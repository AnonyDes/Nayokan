# Website change specification: dev-team answers and tracker

This tracks the [Nayokan Website Change Specification](https://claude.ai/artifact/SPqYMgCfW5nT2R7zSThkPz) (17 November 2026). Part 1 gives the written answers to the dev-team questions Q1–Q6 and decisions D7–D8. Part 2 gives the status of every change, W-01 to W-56.

## Part 1. Answers for the development team (Q1–Q6, D7, D8)

**Q1. Platform and admin access.** The three sites and the admin are one Next.js 16 app hosted on Vercel, with Supabase (Postgres, Auth and Storage) behind it. See [overview.md](../architecture/overview.md). The admin lives at `admin.nayokan.org`. Access requires a named Supabase Auth account with an active staff profile and a role. MFA is enforced: the app redirects users without an authenticator to enrolment and challenges users at the aal1 level. Who holds accounts today can only be read in the Supabase project (`profiles` table) and is not visible from the repository.

**Q2 / D7. Where form submissions go.** No form sends email or writes to a spreadsheet. Every public form calls a server action, which in turn calls a Supabase RPC: `submit_enquiry` for contact, VC, partner and hospitality forms, and `submit_application` for the VTI and Startup Centre applications. The RPCs validate the input, rate-limit, check a honeypot, store the row and return a site-scoped reference shown to the applicant. Staff read submissions in the admin under Enquiries and Applications. Whether the production project is connected, and whether anyone reads those screens, has to be confirmed in the hosted Supabase project and on Vercel. The repo has no production keys.

**Q3. Calling a CRM.** Yes. Submissions already pass through one server-side point (`src/platform/forms/actions.ts`) and are stored in Postgres. There are two options, and both keep the forms unchanged as the spec asks:
- Push from the server action to a webhook or API.
- Better: a Supabase database webhook or queue on insert that forwards records to the CRM and retries on failure. This also covers W-14.

Effort is small once D1 names the CRM and its API. It is about 2–4 days including duplicate matching (W-09) and retries.

**Q4. Editing without a developer.** Yes. The admin has CMS screens for pages, homepage sections, navigation, SEO, articles, programmes, clusters, people, partners, properties and media, plus a review queue. Status changes go through a `transition_content` workflow with an audit log, so publishing already requires approval. D5 still needs to name who holds which role.

**Q5. P0 effort and risks.** The front-end P0 items (W-01 slots, W-05 and W-06 partly) are in progress in this batch. The remaining P0 work is in the database and integration layer:

| Item | Estimate |
|---|---|
| Consent fields and versioning (W-10, W-50) | 1–2 days |
| Acknowledgement email/SMS (W-11) | 1–2 days |
| Routing and owner alerts (W-12, W-38) | 1–2 days |
| CRM forwarding and dedupe (W-08, W-09) | 2–4 days |
| Startup application rebuild (W-16 to W-19) | 4–6 days once the incubation form and D6 are in hand |

The main risks are:
1. The database schema is not version-controlled in this repo. It has to be pulled into `supabase/migrations` before any of the work above.
2. D1 (CRM) and D2 (privacy wording) are on the critical path for 8 December.
3. There is no production Supabase or Resend configuration in the repo to test against.

**Q6. Re-sequencing.**
- Do W-10 and W-50 (consent fields) before W-02's final wording lands. The fields can exist with a version number, and the text can be swapped in later.
- Build the CRM forwarder (W-08 and W-14 together) as a queue behind the existing Supabase store instead of making forms call the CRM directly. Forms then never fail because the CRM is down.
- Split W-17 into the form structure, buildable as soon as the incubation form is shared, and the published criteria, which wait for D6.

**D8. Hosting, stack and data location.**
- Hosting: Vercel, with security headers set in `vercel.json` and HTTPS enforced by Vercel.
- Data: Supabase Postgres, with encryption at rest provided by Supabase. The project's region must be read from the Supabase dashboard and recorded here.
- Files: uploads go to Supabase Storage.
- Email: Resend.

## Part 2. Status by change

Status key:
- **Done:** built in this repo.
- **Partial:** the front-end part is built and a dependency is still open.
- **Ready:** buildable now, not started.
- **Blocked:** waits on a decision or input, named in the table.

| ID | Status | Notes |
|---|---|---|
| W-01 | Partial | Footer and Contact page render email, phone, WhatsApp, address and hours only once confirmed. Values come from D9. |
| W-02 | Blocked (D2) | Privacy and terms pages exist; approved text needed. |
| W-03 | Done | Empty impact tiles and unsourced Startup figures removed. Illustrative labels kept. |
| W-04 | Partial | French labels on the English Startup page translated. Bilingual content waits on D4. |
| W-05 | Partial | Page, campaign (UTM) and "how did you hear" captured on every form. Stored as labelled lines in the message until the schema gains columns. |
| W-06 | Partial | Autosave on this device for applications. Slow-network device testing still to run. |
| W-07 | Partial | Gloway wording approved (signed MoU, "Gloway Education Partner"). Still need what NAMACS stands for. |
| W-08, W-09 | Blocked (D1) | Supabase stores every submission today; CRM forwarding waits on D1. |
| W-10, W-50 | Ready / D2 | Consent JSON is stored now; wording version and date fields need a migration. |
| W-11 | Blocked (D4) | Resend is in the stack; confirmation template waits on the language decision. |
| W-12, W-38 | Blocked (owners) | Pipeline list known; owners must be named. |
| W-13 | Done | Forms only create records; status moves only through admin transitions. To be confirmed in the RPC source. |
| W-14 | Ready | Queue and retry in the database once D1 is decided. |
| W-15 | Partial | Server-side honeypot and rate-limit exist. A visible-free bot check is not yet added. |
| W-16 to W-19 | Blocked (input) | Need the filled incubation form and scoring sheet to mirror the fields exactly. |
| W-20 | Blocked (D8) | Supabase Storage is available; restricted-access bucket to be set up. |
| W-21 | Partial | Autosave on device done; emailed resume link needs the backend. |
| W-22 | Blocked (D6) | |
| W-23, W-44 | Partial | Programme status shows Open, Opening date or Waitlist, linking to the enquiry form. Dates wait on D10. |
| W-24 | Blocked (D1) | |
| W-25 | Done | "Coming soon" removed; consent statement shown. |
| W-26, W-27 | Later (P2) | |
| W-28 to W-36 | Blocked (D3, D10) | |
| W-37 | Later (P2) | |
| W-39 | Ready after W-16 | |
| W-40 to W-42, W-45 | Later (P2) | |
| W-43 | Done | "How we measure impact" note replaces the empty tiles. |
| W-46 | Done (exists), D5 | The admin CMS with an approval workflow already exists; roles to be assigned. |
| W-47 | Done | HSTS, Permissions-Policy and COOP added in `vercel.json`. Vercel redirects HTTP to HTTPS. |
| W-48 | Partial | See D8 above; Supabase region to be recorded. |
| W-49 | Done (exists), D5 | Named accounts, roles and enforced MFA exist; shared logins to be audited in Supabase. |
| W-51 to W-54 | Blocked (D2, D8) | The audit log exists for content transitions. Backups and restore test depend on the Supabase plan. |
| W-55 | Done (exists) | No analytics vendor or cookies are set yet; the adapter only writes to `dataLayer`. |
| W-56 | Ready | Run a scan after W-08 to W-15. |
