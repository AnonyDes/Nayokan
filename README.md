# Nayokan Platform

One Next.js app that serves three public sites and a shared admin/CMS, chosen by hostname.

| Site | Production | Local dev | Route tree |
|---|---|---|---|
| Corporate (incl. Venture Capital, Hospitality) | `nayokan.org` | `http://nayokan.localhost:3000` | `app/(sites)/corporate` |
| Vocational Training Institute | `vti.nayokan.org` | `http://vti.nayokan.localhost:3000` | `app/(sites)/vti` |
| Startup Centre | `startup.nayokan.org` | `http://startup.nayokan.localhost:3000` | `app/(sites)/startup` |
| Admin / CMS | `admin.nayokan.org` | `http://admin.nayokan.localhost:3000` | `app/admin` |

`*.localhost` resolves to 127.0.0.1 in Chrome and Firefox with no `/etc/hosts` edits.

## Quick start

Requirements: Node 22+ (CI uses 22; Node 24 also works) and npm 10+.

```bash
npm ci
cp .env.example .env.local   # fixtures mode works with no Supabase keys
npm run dev
```

Open http://nayokan.localhost:3000.

If port 3000 is taken, use the `dev-alt` entry in `.claude/launch.json`. It runs on port 3100 with matching origin env vars, which are required because host routing includes the port.

**Content source.** `CONTENT_SOURCE` defaults to `fixtures`, so the public sites render from `src/platform/content/fixtures` and need no backend. Set `CONTENT_SOURCE=supabase` and fill in the `NEXT_PUBLIC_SUPABASE_*` keys to read live content. The admin host and the form submissions (RPCs) always need Supabase. Without keys, the admin redirects to `/admin/login`.

**Single-host preview.** On non-production and `*.vercel.app` hosts, `?__site=vti|startup|corporate` switches site and sets a preview cookie.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server (Turbopack) on port 3000 |
| `npm run build` | Production build (`next build --webpack`, the same command Vercel runs) |
| `npm start` | Serves the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint, including the site-boundary import rules |
| `npm test` | Vitest unit tests (pure logic, no network) |
| `npm run test:e2e` | Playwright, one project per host plus routing, a11y and mobile. Starts the dev server itself. |
| `npm run design-compare` | Screenshot diff of the ported pages against the `Designs/` HTML |
| `npm run images:optimize[:people]` | Sharp pipelines that write optimised images into `public/` |

CI (`.github/workflows/ci.yml`) runs typecheck, lint, unit tests, a service-role-key leak check and a production build with `CONTENT_SOURCE=fixtures`.

## Documentation

- [docs/architecture/overview.md](docs/architecture/overview.md): the as-built architecture, tech stack, request flow, data layer and known gaps. **Start here.**
- [docs/architecture/readiness-report.md](docs/architecture/readiness-report.md): the original design and phase plan, including the full route maps and data model.
- [docs/architecture/adr/](docs/architecture/adr/): architecture decisions (single multi-site app, Supabase, site vs world, admin host).
- [docs/architecture/workstreams.md](docs/architecture/workstreams.md): file ownership and shared contracts.
- [docs/content-gaps.md](docs/content-gaps.md): content still awaiting confirmation.
- [docs/architecture/ia-proposal.md](docs/architecture/ia-proposal.md): site structure audit and proposed new navigation and page structure (approved 25 Nov 2026).
- [docs/spec/change-spec-tracker.md](docs/spec/change-spec-tracker.md): status of every item (W-01 to W-56) in the November 2026 website change spec, plus the dev team's answers to its questions.
- [AGENTS.md](AGENTS.md): rules for AI agents and contributors (no redesigns, no fabricated facts, import boundaries).
- `Designs/`: the approved Genspark design package. It is the visual source of truth and is read-only.
