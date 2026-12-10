# Content gaps: facts Nayokan must confirm before launch

Nothing below may be presented publicly as fact until confirmed. Until then the field is withheld from public pages (see `src/platform/content/governance.ts`), a listing shows a neutral publishing note, or the record stays an unpublished draft. Editorial notation such as "tbc" is never rendered publicly.

## Institution
- Current registration number and date (the association was declared in Cameroon in April 2015 per the Architecture Spec; the designs' "EST. 2019" was removed and the About timeline years 2019/2022/2024/2025 are unconfirmed).
- Current office holders and leadership bios/photos (including Prof. Uphie Chinje).
- Postal address, phone, routing emails (`admissions@`, `partners@`, `ir@`, `media@`, `innovators@`, `hospitality@nayokan.org` are placeholders).
- Office hours (design shows Mon–Fri 08:00–18:00 WAT, unconfirmed).
- Privacy policy, terms, cookie notice, data-retention policy.
- Professional vector redraw of the NA logo.

## Partners
- NAMACS, Scino360: consent, logos, relationship wording.
- Gloway: MoU signed (owner confirmed 10 Dec 2026), so the name and "Gloway Education Partner" are published on `/partners` and the VTI About and programme pages. The Gloway logo (taken from the MoU, `public/assets/partners/gloway-logo.png`) is shown on owner instruction; clause 13 expects Gloway's written approval of logo use, so keep that approval on file. Still unpublished: the 5–10 million FCFA supply figure, funding and fee terms, and the FDA-preparation paragraph.
- Names shown in designs (MINEFOP, MINPMEESA, i-DREAMS, SCINO 360, Univ. Yaoundé I, MINRESI, Conception X, Enovation, MINESUP) and the six universities on the Startup university page: confirm each relationship and consent.

## VTI
- Programmes (Compressed Earth Brick, Plumbing, Food Processing, Electrical Works, and design items such as "Professional Growth Engineering"): durations, fees, intakes, cohorts, accreditation, eligibility ages, practical/theory split.
- Clusters (Food Processing, Earth Brick, Plumbing and Water Services, "Agri-Food & Production"): member counts, locations, status.
- Nav labels for vti.nayokan.org (derived from designs, flagged for confirmation).

## Startup Centre
- Cohort size, programme length (designs: 26 weeks, 6 milestones), next intake.
- Commercialization stage model (three versions exist: 5-stage PRD, 6-stage design page, Scino360 Think→Design→Build Relationships→Validate→Model & Finance).
- Mentor names, roles, expertise.
- Portfolio ventures (names, sectors, regions, founding years).
- Nav labels for startup.nayokan.org (derived from designs, flagged for confirmation).

## Venture Capital
- Legal entity, thesis, sectors, stage focus, instruments, ticket sizes, committee. No investment solicitation or promised returns. The design "Fund overview · Live" panel and bar chart show no real data and must not display figures.
- Portfolio and pipeline company names ("Seed Ticket Programme", "Growth Co-investment Vehicle" are design inventions).

## Hospitality
- Property names (Copy doc demos: Urban Guesthouse Yaoundé, Business Stay Residence, Family Short-Stay Apartment; design: The Nayokan Guesthouse), locations, rooms, capacity, amenities, rates, photos, external booking URLs.

## Impact
- Every figure (people trained, enterprises organized, innovators, ventures, partners, funding mobilized), each with source, evidence and reporting period. None exist yet.
- Reports listed on the impact page (page counts, dates).

## Content inconsistencies to resolve
- Nayokan System stage wording (Build Capability… vs Capability…). Implementation uses the prompt/Spec wording: Build Capability, Organize Production, Create Demand, Commercialize Innovation, Mobilize Capital, Build Productive Assets.
- Response-time promises (24h, one business day, 5–10 business days, 4 weeks) differ between forms.
- Reference number formats. Implementation: `APP/<SITE>/<YYYY>/<NNNN>`, `ENQ/<SITE>/<YYYY>/<NNNN>`.

## Photography (added September 2026)
- The only approved photographs are the nine taken at the launch of the VTI computer lab in Yaoundé (`public/assets/photos/nayokan-0*.jpg`). Generated images that had replaced them were removed; see `docs/architecture/ux-refinement-2026-09.md` §0.
- Every other photographic slot renders an art-directed placeholder. The shot list, with role, subject, location, composition, ratio and treatment for each slot, is `src/ui/media/image-briefs.ts`. Supplying a photograph means adding it as that slot's `asset` (or as a CMS media override); layouts do not change.
- Four Worlds headlines and activity lists on the home page and What We Do are directional and flagged CONTENT TO BE CONFIRMED (`src/platform/content/worlds.ts`).
- Venture Capital fund structure (stage focus, geography, sectors) is now flagged as unconfirmed, and the pipeline table is labelled illustrative.

### Illustrative images: workflow (added 27 September 2026)
- Sources live in `art-source/illustrative/<name>.jpg` and are **not served**. `npm run images:optimize` writes responsive WebP variants (480/800/1280 px, 15-150 KB each) to `public/assets/photos/illustrative/` plus `src/ui/media/illustrative-manifest.json`. Commit the sources, the variants and the manifest together.
- Generic slot images are named after the slot in `src/ui/media/image-briefs.ts`. Per-record images use the convention `programme-<slug>`, `cluster-<slug>`, `property-<slug>`; a matching file is picked up automatically, with no code change.
- Illustrations have no visible badge. Keep their alt text descriptive and identify them as illustrations. Real photography can replace them through the slot's `asset` or a CMS media override.
- Do not create illustrative portraits for named or "tbc" people (mentors, leadership, portfolio founders). An AI face next to a real person's role is a fabricated fact. Those cards keep initials until real portraits exist.

## VTI programme catalogue (added October 2026)
- The six demo VTI programmes were replaced by two source-backed offerings: Local Manufacturing & Sustainable Construction, and Agro-Industrialization, Export Systems & Market Access. Every statement, its source and its publication decision is in `docs/content/vti-programmes-source-matrix.md`.
- Both are `under_development` with applications closed. No duration, fee, intake date, entry requirement, assessment, certificate recognition or employment outcome is published.
- Their hero images reuse existing illustrations (`programme-<slug>` convention), with alt text that identifies them as such.
- Waiting on the client: final titles (the manufacturing title is provisional), what NAMACS stands for, approved Nayokan–Gloway relationship wording, whether the MINEFOP / MINPMEESA accreditation lines and the FDA-preparation paragraph may be public, programme logistics, and real photography.
- `scripts/vti-programmes-update.sql` mirrors the two records for Supabase. It is not applied: production renders the fixtures, and publishing in Supabase needs client approval.

## Products (NAMACS and Agri Business), added 7 Dec 2026

Pages: `/products`, `/products/namacs`, `/products/agri-business`. Copy is in `src/sites/corporate/products.ts`; photos and clips were supplied by Nayokan on 25 Nov 2026 (originals: `art-source/products`; encoding: `scripts/encode-product-videos.sh`). The copy describes only what the footage shows. Waiting on the client:
- What NAMACS stands for, and whether "brick production centre" is the official description.
- Brick specification: dimensions, weight, compressive strength, whether "compressed earth brick bound with cement" is correct.
- Prices, minimum order, output per day, delivery or collection, and the centre's address and opening hours.
- Agri Business: the names of the four products shown (the leaf-wrapped speciality, the "prepared foods" bag, and whether the greens are ndolé), pack sizes, prices, where to buy, and any certifications.
- Who handles product orders (product enquiries currently arrive through the general enquiry form as "Product order or enquiry").
- Whether the team clip (`namacs-team`, with sound) is approved for public use, and consent from the people shown.
