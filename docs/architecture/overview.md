# Architecture overview (as built)

This page describes the repository as it stands on 25 November 2026. The original plan, with the full route maps, data model and phase plan, is in [readiness-report.md](readiness-report.md). Decisions are recorded in [adr/](adr/). Setup steps are in the root [README](../../README.md).

## 1. Shape of the system

```
Browser ──► Vercel (one project, 4 domains)
              │
              ▼
         proxy.ts  ── hostname → site (src/platform/sites/route-request.ts)
              │        rewrite "/x" on vti.* → "/vti/x", sets x-nayokan-site
              │        admin.* → refresh Supabase session, gate /admin/login
              ▼
   app/(sites)/corporate | vti | startup        app/admin/(shell)/…
              │                                       │
              ▼                                       ▼
   src/sites/<site>  (site-only components/css)  src/admin (kit, editor, actions)
              │                                       │
              └──────── src/ui  (tokens, nav/footer, forms, motion, media)
                        src/platform (sites, content repo, auth, forms, env, seo, analytics)
                                      │
                        CONTENT_SOURCE=fixtures ─► src/platform/content/fixtures
                        CONTENT_SOURCE=supabase ─► Supabase Postgres (RLS) · Auth (MFA) · Storage
```

There is one Next.js app and one build. Each hostname selects a route tree, and each site gets its own layout, navigation, theme class, SEO and sitemap. All sites share one content API, one auth system and one design system. See [ADR-001](adr/001-multi-site-single-app.md).

## 2. Tech stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 16.3** (App Router, Turbopack in dev, webpack for `build`) | Request interception lives in `proxy.ts`, the Next 16 replacement for `middleware.ts`. Bundled docs: `node_modules/next/dist/docs/`. |
| UI runtime | **React 19.2**, mostly Server Components | Client components only for nav panels, forms, motion and admin editors. |
| Language | **TypeScript 5** (strict), path alias `@/` → `src/` | |
| Styling | **Tailwind CSS v4** (via `@tailwindcss/postcss`) plus hand-ported design CSS in `src/ui/styles/*.css` and `src/sites/<site>/styles` | Tokens are defined in `src/ui/styles/tokens.css`. Per-site themes use `.site-corporate`, `.site-vti` and `.site-startup`; per-world themes use `worlds.css`. |
| Fonts | `next/font/google`: Manrope, Inter, IBM Plex Mono | Loaded in `app/layout.tsx`. |
| Validation | **Zod 4** | Env (`src/platform/env`) and form schemas (`src/platform/forms/schemas.ts`). |
| Backend | **Supabase**: Postgres with RLS, Auth with MFA, Storage | `@supabase/ssr` and `@supabase/supabase-js`. The clients live in `src/platform/supabase/{browser,server,service,public}.ts`. `service.ts` is `server-only`. |
| Email | Resend (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`) | Used for notifications. Optional in dev. |
| Analytics | Adapter in `src/platform/analytics` | Pushes to `window.dataLayer` and logs to the console in dev. No vendor is wired up yet. |
| Unit tests | **Vitest 4** | Pure logic only (`*.test.ts`). `server-only` is stubbed in `test/helpers`. |
| E2E | **Playwright** with `@axe-core/playwright` | One project per host (corporate, vti, startup, admin, routing, a11y, mobile). |
| Design QA | `scripts/design-compare.ts` (pixelmatch, pngjs) | Diffs the ported pages against `Designs/*.html`. |
| Images | `sharp` scripts in `scripts/optimize-*.mjs` | Manifests are in `src/ui/media/*.json`. |
| Lint | ESLint 9 flat config, `eslint-config-next` | Adds site-boundary `no-restricted-imports` rules. |
| Hosting | **Vercel** (`vercel.json`) | Security headers are set there. The build command is `next build --webpack`. |
| CI | GitHub Actions (`.github/workflows/ci.yml`), Node 22 | Runs typecheck, lint, unit tests, a service-role-key guard and a fixtures-mode build. |

## 3. Request flow and routing

1. `proxy.ts` reads the `Host` header. `routeRequest()` in `src/platform/sites/route-request.ts` is a pure function, unit-tested, that returns one of four decisions: `redirect`, `notFound`, `admin` or `rewrite`.
2. On a site host, `/about` on `vti.*` is rewritten to `/vti/about` internally, and the `x-nayokan-site` header is set. Requests that try to reach the internal prefixes directly (for example `nayokan.org/vti/...`) are redirected or return a 404.
3. On the admin host, the Supabase session cookie is refreshed and unauthenticated users are sent to `/admin/login`. Authorization itself happens server-side (`src/platform/auth/guard.ts` `requireStaff`) and through RLS. The hostname is never a security boundary.
4. Preview hosts (`*.vercel.app` and non-production builds) accept `?__site=<id>`, which sets a `nayokan_site` cookie so a single host can show any site.
5. Site origins come from `NEXT_PUBLIC_SITE_ORIGIN_*` and `NEXT_PUBLIC_ADMIN_ORIGIN` (`src/platform/sites/registry.ts`). Routing matches on host **including the port**, so running on a port other than 3000 needs matching origin vars (see the `dev-alt` entry in `.claude/launch.json`).
6. Retired VTI programme slugs are 308-redirected in `next.config.ts`.

## 4. Code layout and boundaries

```
app/
  layout.tsx, globals.css, robots.ts, not-found.tsx
  (sites)/corporate/…   home, about (#impact), what-we-do (Services), programmes, news(/[slug]),
                        venture-capital (#approach #process #portfolio #investors),
                        hospitality (#properties #enquire, properties/[slug]),
                        products (overview, namacs, agri-business; each #order), contact, apply, partners, legal
  (sites)/vti/…         home, programmes(/[slug]), how-to-join, about (#clusters), contact, apply(+success), legal
  (sites)/startup/…     home, programme (#pathway), how-to-apply, opportunities, about (#universities),
                        contact, mentors, portfolio(/[slug]), apply(+success), legal
                        Structure: docs/architecture/ia-proposal.md. Old URLs 308-redirect (next.config.ts).
  admin/login(/mfa, /mfa/enrol)
  admin/(shell)/…       ~30 CMS screens: pages, homepage, navigation, seo, articles, stories,
                        programmes, clusters, opportunities, people, mentors, partners, portfolio,
                        properties, media, applications, enquiries, impact-metrics, evidence,
                        review-queue, audit, users, roles, settings, notifications, search, help
src/
  platform/   shared non-visual: sites (registry, routing), content (repository + governance),
              auth, forms (server actions → Supabase RPC), env, seo, analytics, supabase clients
  ui/         shared visual: components (site-nav, site-footer, heroes, forms, states…),
              styles (tokens + ported design CSS), motion, media manifests
  sites/<site>/  site-only components and styles
  admin/      admin kit, sidebar/topbar, block editor, server actions (transition_content RPC)
e2e/          Playwright specs per host
test/helpers/ Vitest stubs
scripts/      image optimisation, design compare, audits, SQL one-offs, seed publish
Designs/      approved Genspark HTML/CSS package (read-only source of truth)
docs/         architecture, ADRs, content source matrices, content gaps
```

ESLint enforces the following rules:
- `src/sites/<a>` and `app/(sites)/<a>` may not import from `@/sites/<b>`.
- `src/platform` and `src/ui` may not import from `@/sites/*`.

## 5. Content and data layer

- **Single entry point:** `getContentRepository()` in `src/platform/content/index.ts` returns a `PublicContentRepository` (`repository.ts`). Pages only call this function and never touch Supabase or the fixtures directly.
- **Two implementations:**
  - `fixtures` (the default, about 1.4k lines in `fixtures/data.ts`) lets every public page render without a backend.
  - `supabase` reads from these tables: `pages`, `site_home_sections`, `site_settings`, `navigation_items`, `programmes`, `clusters`, `opportunities`, `articles`, `stories`, `profiles`, `person_placements`, `mentors`, `partner_placements`, `venture_placements`, `properties`, `property_media`, `media`, `impact_metrics` and `impact_metric_values`.
- **Governance:** `src/platform/content/governance.ts` enforces the publishing rules from AGENTS.md:
  - Demo content carries `provenance.isDemo`.
  - `unconfirmedFields` are withheld from public pages.
  - Unverified metrics show "Published once verified" instead of a number.
- **Writes:** public forms submit through server actions in `src/platform/forms/actions.ts`, which call the `submit_enquiry` and `submit_application` RPCs. Admin content moves through workflow states via the `transition_content` RPC.
- **Site vs world:** content is scoped by *site* (which hostname shows it) and tagged with a *world* (skills, production, markets, innovation, funding, hospitality) that drives theming and analytics. See [ADR-003](adr/003-site-vs-world.md).

## 6. Environment variables

| Var | Needed for | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_ORIGIN_{CORPORATE,VTI,STARTUP}`, `NEXT_PUBLIC_ADMIN_ORIGIN` | Routing, absolute URLs, SEO | `http://*.nayokan.localhost:3000` |
| `CONTENT_SOURCE` | `fixtures` or `supabase` | `fixtures` |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Admin, forms, `CONTENT_SOURCE=supabase` | none |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only privileged operations | none. CI blocks it outside `server-only` modules. |
| `PREVIEW_SECRET` | Draft preview | optional |
| `RESEND_API_KEY`, `RESEND_FROM_EMAIL` | Email notifications | optional |

## 7. Testing and quality gates

| Gate | Command | State on 25 Nov 2026 |
|---|---|---|
| Types | `npm run typecheck` | clean |
| Lint | `npm run lint` | clean |
| Unit | `npm test` | 5 files, 147 tests passing |
| E2E | `npm run test:e2e` | 7 specs across 7 Playwright projects. Needs `npx playwright install chromium`. |
| Build | `npm run build` | run in CI with `CONTENT_SOURCE=fixtures` |

## 8. Known gaps and housekeeping

- **The database schema is not in the repo.** There is no `supabase/migrations/` folder. The live schema, RLS policies and RPCs exist only in the hosted Supabase project, and `src/platform/supabase/types.ts` is still a placeholder (`Database = any`). Pull the schema with `supabase db pull` and generate types before doing any data-model work.
- **`npm run test:rls` is broken.** It points at `vitest.rls.config.ts`, which does not exist.
- **Version drift.** CI pins Node 22, while `@types/node` is `^20` and local machines may run Node 24. Pick one version and pin it with `.nvmrc` or `engines`.
- **Stray root files.** Ten `WhatsApp Image *.jpeg` files are tracked in git at the repo root; they belong under `art-source/`. The phase spec `.md` files, shell dotfiles (`.bashrc`, `.profile`, `.zshrc`, `.gitconfig`) and an empty `.gitmodules` are untracked but sit in the repo root.
- **`docs/architecture/workstreams.md` references Windows paths** (`D:\Nayokan`). Development now also happens on Linux, so read those paths as "the repo root".
