# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

AGENTS.md (imported above) holds the hard rules: no redesigns, no fabricated institutional facts, the approved IA, and import boundaries. The sections below add commands and the architecture you need to be productive; they don't repeat those rules.

## Commands

```bash
npm run dev                  # Turbopack dev server, port 3000. Open http://nayokan.localhost:3000
npm run typecheck            # tsc --noEmit
npm run lint                 # ESLint, includes the site-boundary import rules
npm test                     # Vitest, pure logic only (no network/DB)
npm run build                # next build --webpack (same command Vercel runs)
npm run test:e2e             # Playwright; starts the dev server itself, needs `npx playwright install chromium`
npm run design-compare       # pixel-diff ported pages against Designs/*.html
```

Single tests:

```bash
npx vitest run src/platform/sites/route-request.test.ts   # one unit file
npx vitest run -t "name fragment"                          # by test name
npx playwright test --project=vti                          # one host project (corporate, vti, startup, admin, routing, a11y, mobile)
```

Setup: `cp .env.example .env.local`. With no Supabase keys the public sites render from fixtures (`CONTENT_SOURCE=fixtures`, the default); the admin host and form submissions always need Supabase. If port 3000 is busy, use the `dev-alt` entry in `.claude/launch.json` (port 3100 with matching `NEXT_PUBLIC_*_ORIGIN` vars). Host routing matches on host **including the port**, so any other port needs matching origin env vars.

CI runs typecheck, lint, unit tests, a service-role-key leak check and a fixtures-mode build on Node 22.

## Architecture

**One app, four hosts.** `proxy.ts` (the Next 16 replacement for `middleware.ts`) calls the pure, unit-tested `routeRequest()` in `src/platform/sites/route-request.ts`, which returns `redirect | notFound | admin | rewrite`. A request to `vti.nayokan.org/about` is rewritten internally to `/vti/about` and tagged with an `x-nayokan-site` header; direct hits on internal prefixes (`nayokan.org/vti/...`) redirect or 404. On the admin host the proxy only refreshes the Supabase session and bounces to `/admin/login`; real authorization is `requireStaff` in `src/platform/auth/guard.ts` plus RLS. When debugging routing, read `route-request.ts` and `src/platform/sites/registry.ts` (origins come from env) before the pages.

**Single-host preview.** On non-production and `*.vercel.app` hosts, `?__site=vti|startup|corporate` sets a `nayokan_site` cookie so one host can show any site. The cookie never applies to `/` on the apex.

**Layers** (ESLint enforces the arrows; see `eslint.config.mjs`):
- `app/(sites)/{corporate,vti,startup}` and `app/admin` are thin route trees. Site-specific components and CSS live in `src/sites/<site>`; a site may not import another site.
- `src/ui`: shared visual layer (tokens in `styles/tokens.css`, ported design CSS, nav/footer/heroes/forms, motion, media manifests).
- `src/platform`: shared non-visual layer (sites, content, auth, forms, env, seo, analytics, supabase clients). Neither `ui` nor `platform` may import `@/sites/*`.
- `src/admin`: CMS kit and server actions (content moves through workflow states via the `transition_content` RPC).

**Content access.** Pages call only `getContentRepository()` (`src/platform/content/index.ts`), never Supabase or fixtures directly. It returns a `PublicContentRepository` backed either by `fixtures/data.ts` or by Supabase, switched by `CONTENT_SOURCE`. `governance.ts` applies the publishing rules from AGENTS.md (demo provenance, `unconfirmedFields` withheld, unverified metrics). Content is scoped by *site* (which host shows it) and tagged with a *world* (drives theming/analytics, ADR-003).

**Writes.** Public forms are server actions in `src/platform/forms/actions.ts` calling the `submit_enquiry` / `submit_application` Supabase RPCs. `src/platform/supabase/service.ts` is `server-only`; CI fails if the service-role key appears elsewhere.

**Styling.** Tailwind v4 plus hand-ported design CSS. Per-site theme classes are `.site-corporate`, `.site-vti`, `.site-startup`; per-world themes are in `worlds.css`.

**Old URLs.** Retired routes (e.g. old VTI programme slugs, pre-IA paths) are 308-redirected in `next.config.ts`; add redirects there when moving pages.

## Gotchas

- Next.js here has breaking changes from what you may know: read `node_modules/next/dist/docs/` before writing Next-specific code.
- The Supabase schema, RLS and RPCs are **not in the repo** (no `supabase/migrations/`), and `src/platform/supabase/types.ts` is a placeholder (`Database = any`). Pull the schema before data-model work.
- `npm run test:rls` points at `vitest.rls.config.ts`, which doesn't exist.
- `Designs/` is read-only. `scripts/` is excluded from lint.
- Unit tests stub `server-only` via `test/helpers/server-only-stub.ts`; `*.rls.test.ts` and `e2e/` are excluded from Vitest.

## Docs map

`docs/architecture/overview.md` (as-built, start here) · `readiness-report.md` (route maps, data model) · `ia-proposal.md` (approved site structure) · `workstreams.md` (file ownership; read Windows paths as the repo root) · `adr/` · `docs/content-gaps.md` · `docs/spec/change-spec-tracker.md` (W-01…W-56 status).
