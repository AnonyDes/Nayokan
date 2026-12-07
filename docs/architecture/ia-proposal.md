# Site structure audit and proposal

On 25 November 2026 we audited all 41 public pages across nayokan.org, vti.nayokan.org and startup.nayokan.org. The audit is based on page headings, word counts, calls to action, navigation and footers. This proposal reorganises the three sites along conventional lines: each page does one job, the information people look for sits where they expect it, and contact details and location appear on every site.

**Status: approved by the owner on 25 November 2026; being implemented.** It departs from two earlier rules:
- The approved Genspark designs are ported as-is with no redesign (`AGENTS.md`).
- The October 2026 decision to introduce VTI, the Startup Centre and Hospitality only through What We Do.

Approval of this proposal replaces both rules for the pages listed below. Visual style, components and copy tone stay as designed. Only the structure changes.

## 1. What the audit found

### The same story is told several times
- **The four divisions** are explained three times: "How the pieces fit together" and "One institution. Four distinct worlds." on the corporate home, then "The four parts of Nayokan" on What we do.
- **The skill-to-business pathway** appears on both the home page and What we do.
- **The Startup Centre pathway** is described three times, with different counts:
  - five stages on the home page;
  - six milestones on `/programme`;
  - a third version on `/commercialization`.
- **`startup.nayokan.org/programme` and `/programmes` are the same page** (752 words each).
- **The four VTI cluster pages** share one template with almost no content (about 215 words each).

### What visitors need is missing or buried
- **Location:**
  - No site gives a street address, map, phone number or opening hours.
  - The only location shown anywhere is "Yaoundé · Cameroon" on the corporate Contact page.
- **Contact page:** it opens with a tagline ("Say hello. Or send a serious enquiry."), not with contact details. Its four enquiry types don't match the seven pipelines in the spec (W-12, W-38).
- **VTI and Startup Centre:**
  - Neither site has a Contact page.
  - Neither says where it is, when the next intake opens, what it costs, or who is eligible.
- **Main corporate menu:** it has no link to VTI, the Startup Centre or Hospitality, the three services people come for.
- **Apply:**
  - The corporate footer's Apply link goes to a generic `/application` form whose heading reads "Application · P/004".
  - VTI has both a "Register your interest" form on its home page and a separate `/apply` page that says applications are not open.

### Pages that are too thin or too wordy
- **Too thin:** Venture Capital is split into five pages:

  | Page | Words |
  |---|---|
  | VC home | 291 |
  | `/approach` | 179 |
  | `/pipeline` | 153 |
  | `/partner` | 93 |
  | `/portfolio` | 43 |

  Hospitality is split into two pages (255 and 173 words).
- **Impact** is a main menu item. Its page has five sections of text about how figures will be reported, but no figures yet.
- **Startup menu items with nothing behind them:** Portfolio and Mentors have no entries yet but sit in the main menu.
- **Corporate home:** nine sections. Several are philosophy ("Evidence over exaggeration", "Build the next productive system with us") rather than what a visitor can do.
- **Duplicate links:** the VTI and Startup footers each list Privacy and Terms twice.

## 2. Principles

1. **One job per page.** Contact is for contacting, Apply is for applying, About is for who we are.
2. **Every site answers four questions within one click:**
   - What is this?
   - Is it for me?
   - How do I join or apply, when, and at what cost?
   - Where are you, and how do I reach you?
3. **Same skeleton on every site:**
   - Header: Overview · offer · How to apply · About · Contact, plus an Apply button.
   - Footer: contact block, links and legal.
4. **Say each thing once, in one place, and link to it elsewhere.** No section is repeated across pages.
5. **Nothing empty in the menus.** Pages without content (Portfolio, Mentors, Impact figures) stay reachable but drop out of the main menu until they have content.

## 3. Proposed structure

### nayokan.org (corporate)

**Header:** About · Services ▾ (Vocational Training, Startup Centre, Venture Capital, Hospitality) · Products ▾ (NAMACS brick centre, Agri Business; added 7 Dec 2026 at the owner's request) · Programmes · News · Contact · **[Apply]**

| Page | Purpose | Sections, in order | Replaces |
|---|---|---|---|
| Home `/` | What Nayokan is and where to go next | 1. Hero with three actions: Find training, Get startup support, Contact. 2. Our services: four cards, one link each. 3. Open programmes with status and dates. 4. How it works: the pathway, shown once. 5. Partners, once confirmed. 6. Latest news. 7. Contact strip: address, phone, email, hours | Home's nine sections. The two "four worlds" sections, "Evidence over exaggeration" and the closing slogan are removed. |
| Services `/what-we-do` | Overview of the four services | One block per service: who it is for, what you get, and a link to the service and its form (W-39) | Repeated pathway and "four parts" text removed |
| About `/about` | Who we are | Mission and values, leadership, timeline, "Our impact" (the measurement note until figures exist), partners | Folds in `/impact`. `/partners` stays as a sub-page. |
| Programmes `/programmes` | Every programme on one list | Filter by service; each programme shows status, next date, who it is for, cost and an Apply link | Unchanged in role |
| Venture Capital `/venture-capital` | One page for founders and investors | What we invest in → how the process works → portfolio (consented ventures only) → two routes: founders (W-40) and investors and partners (W-41) | Merges `/approach`, `/pipeline`, `/portfolio`, `/partner` (the old URLs redirect) |
| Hospitality `/hospitality` | The properties and how to book | Property cards with photos, capacity and what's offered → enquiry form (W-42) | Merges `/hospitality/properties` (redirect) |
| Products `/products`, `/products/namacs`, `/products/agri-business` | Showcase what Nayokan makes, and take orders | Overview: two product panels. NAMACS: the brick, how it is made (five filmed steps), training, on-site photos and clips, order form. Agri Business: the range, why processing and packing matter, order form. Order forms are the general enquiry form preset to "Product order or enquiry" | New (7 Dec 2026) |
| News `/news` | Announcements | Cohorts, calls, events (W-45) | Renames `/insights` (redirect) |
| Contact `/contact` | How to reach us | 1. Contact details: address, map, phone, WhatsApp, email, hours (W-01). 2. "Who to contact for what": the seven pipelines, each linking to its own form (W-38). 3. General enquiry form | Tagline-first layout |
| Apply `/apply` | Choosing where to apply | Two cards: Apply to VTI, Apply to the Startup Centre | Removes the generic `/application` form (redirect) |
| Footer | The same on every page | Contact block (address, phone, email, hours) · Services · About · Programmes · News · Sitemap · Privacy · Terms | |

### vti.nayokan.org

**Header:** Overview · Programmes · How to join · About VTI · Contact · **[Apply]**

| Page | Purpose | Sections, in order | Replaces |
|---|---|---|---|
| Overview `/` | What VTI is and what is open | 1. Hero. 2. Programmes with status and dates. 3. How to join, in short. 4. Location and facilities. 5. Contact strip | Home's "Register your interest" form moves to Apply |
| Programmes `/programmes` and `/programmes/[slug]` | Programme detail | Overview, who it is for, entry requirements, dates, duration, fees, location, what you receive (W-28), then Apply | Unchanged in role; empty fields hidden until confirmed |
| How to join `/how-to-join` (new) | Admissions | Eligibility, steps, dates, fees, documents, FAQ | New |
| About VTI `/about` (new) | Who VTI is | Mission, location and facilities, partners (Gloway once approved, W-31), the after-training pathway | Absorbs `/clusters`; the four cluster pages merge into one section until they have content |
| Contact `/contact` (new) | How to reach VTI | Address, map, admissions phone and email, hours, enquiry form | New |
| Apply `/apply` | Applying or registering interest | The form when open, otherwise "Not currently open" with a waitlist form (W-23) | Merges the home page form and `/apply` |

### startup.nayokan.org

**Header:** Overview · Programme · How to apply · Opportunities · About · Contact · **[Apply]**

| Page | Purpose | Sections, in order | Replaces |
|---|---|---|---|
| Overview `/` | What the Centre does and for whom | 1. Hero. 2. The two routes: innovator and business accelerator (W-16). 3. The pathway, defined once. 4. Next cohort dates. 5. Contact strip | Home's portfolio and "universities" blocks move out |
| Programme `/programme` | Everything about the programme | The pathway (one version), what the Centre provides, duration and cohort cycle | Merges `/programmes` (duplicate) and `/commercialization` (redirects) |
| How to apply `/how-to-apply` (new) | Admissions | Eligibility, the nine criteria once approved (W-22), steps, dates, decision date (W-23) | New |
| Opportunities `/opportunities` | Calls and challenges | Unchanged | |
| About `/about` (new) | Who the Centre is | Mission, team, university partnerships, mentors and portfolio (shown once they have content) | Absorbs `/university-partnerships`; `/mentors` and `/portfolio` stay as linked sub-pages and leave the main menu |
| Contact `/contact` (new) | How to reach the Centre | Address, map, phone, email, hours, enquiry form | New |
| Apply `/apply` | Applying | Choose a route first, then the six-step form (W-16, W-17) | Unchanged in role |

## 4. What needs Nayokan's input

These pages are built so they look complete without the missing facts. Each empty field is hidden until its value is confirmed.

| Needed | Used on |
|---|---|
| Street address and a map location for each site; phone, WhatsApp, email and hours (D9) | Contact pages, footers, contact strips |
| Programme dates, fees and entry requirements (D10) | Programmes, How to join, How to apply |
| Selection criteria and weights (D6) | How to apply |
| Confirmation that Impact leaves the main menu, and of the merged URLs | Navigation |

## 5. Suggested order of work

1. Contact pages, contact blocks in footers, and location on all three sites.
2. Header and footer navigation on all three sites, with redirects for the merged URLs.
3. Corporate home and Services (removing repetition).
4. Venture Capital and Hospitality merges.
5. VTI: How to join, About and Contact pages, and the clusters merge.
6. Startup: Programme merge, How to apply, About.
7. Re-run the e2e and accessibility suites, and update `docs/architecture/overview.md` with the new route map.
