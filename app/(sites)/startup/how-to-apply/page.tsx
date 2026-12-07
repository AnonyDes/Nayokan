import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { STARTUP_CENTRE_COPY } from "@/platform/content/worlds";
import { SubHero } from "@/ui/components/heroes";
import { PublishingNote } from "@/ui/components/publishing-note";
import { CohortDates } from "@/sites/startup/components/cohort-dates";
import { APPLICATION_STEPS } from "@/sites/startup/components/application-steps";
import { PATHWAY_HREF } from "@/sites/startup/components/pathway";

export const metadata: Metadata = {
  title: "How to apply",
  description:
    "Who can apply to the Nayokan Startup Centre, how applications are reviewed, the steps from application to decision and what to prepare.",
  alternates: canonical("/how-to-apply"),
};

// Who can apply: existing Startup Centre copy only (worlds.ts, the
// application form and the Opportunities page).
const ELIGIBILITY = [
  { label: "Who", desc: STARTUP_CENTRE_COPY.audience },
  {
    label: "Affiliation",
    desc: "Optional. You can apply through a higher institute or other institution, or on your own: independent innovators are welcome.",
  },
  {
    label: "Stage",
    desc: "From an idea to a business with first customers. Each submission is matched to the right stage of the pathway.",
  },
  {
    label: "Partner calls",
    desc: "Calls and challenges listed on Opportunities set their own eligibility, stated with each call.",
  },
];

// From application to decision. Wording follows the application form and
// its confirmation page; no timings are stated until they are confirmed.
const STEPS = [
  { title: "Prepare", body: "Gather what the form asks for (listed below). Where your browser allows it, your answers are saved on this device as you go, so you can come back to them." },
  { title: "Apply online", body: "Complete the six-step application on this site." },
  { title: "Get your reference", body: "Your submission is logged with the Startup Centre selection panel and you receive a reference. Keep it for any correspondence." },
  { title: "Panel review", body: "The selection panel reviews your application against the pathway and matches it to the right stage." },
  { title: "Decision", body: "You receive a written first-round decision: a cohort offer, a hold with feedback, or a considered decline." },
];

export default function HowToApply() {
  return (
    <>
      <SubHero
        sec="§ Startup Centre · How to apply"
        crumbs={[
          { label: "Nayokan", href: siteUrl("corporate", "/") },
          { label: "Startup Centre", href: "/" },
          { label: "How to apply" },
        ]}
        title={
          <>
            How to <em>apply.</em>
          </>
        }
        lede="Who can apply, how applications are reviewed, what happens after you submit and what to prepare."
        actions={
          <>
            <a href="/apply" className="btn btn-primary">
              Apply <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a href="/contact" className="btn btn-ghost">
              Ask a question
            </a>
          </>
        }
      />

      <section className="section">
        <div className="wrap">
          {/* 1. Eligibility */}
          <div className="spec-grid" id="eligibility" style={{ alignItems: "start", marginBottom: 64 }}>
            <div className="spec-head">
              <h2>
                Who can
                <br />
                apply.
              </h2>
            </div>
            <div>
              {ELIGIBILITY.map((e) => (
                <div key={e.label} className="stage-num-row">
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.75rem",
                      letterSpacing: "0.14em",
                      color: "var(--green-deep)",
                      textTransform: "uppercase",
                    }}
                  >
                    {e.label}
                  </span>
                  <p style={{ color: "var(--ink)", fontSize: "0.98rem", lineHeight: 1.55 }}>{e.desc}</p>
                </div>
              ))}
              <p style={{ marginTop: 24, display: "flex", gap: 24, flexWrap: "wrap" }}>
                <a href="/programme#who" className="link-inline">
                  The programme&rsquo;s intake tracks <span className="arrow" aria-hidden="true">→</span>
                </a>
                <a href="/opportunities" className="link-inline">
                  Open calls <span className="arrow" aria-hidden="true">→</span>
                </a>
              </p>
            </div>
          </div>

          {/* 2. Selection criteria (W-22, waiting on D6) */}
          <div className="spec-grid" id="criteria" style={{ alignItems: "start" }}>
            <div className="spec-head">
              <h2>
                How we
                <br />
                select.
              </h2>
            </div>
            <PublishingNote
              eyebrow="Published once approved"
              title="The selection criteria and their weights will be published here once approved."
            >
              <p>
                Every application is reviewed by the Startup Centre selection panel against the{" "}
                <a href={PATHWAY_HREF} className="link-inline">
                  commercialization pathway
                </a>
                .
              </p>
            </PublishingNote>
          </div>
        </div>
      </section>

      {/* 3. Steps from application to decision */}
      <section className="ed-band" id="steps">
        <div className="wrap">
          <div className="ed-band-inner">
            <div>
              <h2>From application to decision.</h2>
            </div>
            <ol className="ed-steps">
              {STEPS.map((s) => (
                <li key={s.title}>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {/* 4. Dates (W-23, waiting on D10) */}
          <div id="dates" style={{ marginBottom: 64 }}>
            <CohortDates
              title="Dates"
              emptyTitle="Application dates, the next cohort start and the decision date will be published here once confirmed."
              emptyBody="Applications are accepted continuously in the meantime."
            />
          </div>

          {/* 5. What to prepare: mirrors the six steps of the application form */}
          <div className="spec-grid" id="prepare" style={{ alignItems: "start" }}>
            <div className="spec-head">
              <h2>
                What to
                <br />
                prepare.
              </h2>
              <p>The application has six steps. Only the fields marked as required must be filled in.</p>
            </div>
            <div className="sub-2col-grid">
              {APPLICATION_STEPS.map((s, i) => (
                <div className="deliver-card" key={s.title}>
                  <span className="meta">
                    Step {String(i + 1).padStart(2, "0")} · {s.title}
                  </span>
                  <p style={{ color: "var(--muted)", fontSize: "0.92rem" }}>{s.prepare}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Apply or ask */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div
            className="sub-split-card"
            style={{
              background: "var(--ink)",
              color: "var(--paper)",
              alignItems: "center",
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  fontSize: "clamp(2rem,3.4vw,3rem)",
                  letterSpacing: "-0.04em",
                  lineHeight: 1,
                  color: "var(--paper)",
                  marginTop: 16,
                }}
              >
                Ready to{" "}
                <em style={{ fontStyle: "italic", fontWeight: 500, color: "var(--green)" }}>apply</em>?
              </h2>
            </div>
            <div>
              <p style={{ color: "var(--muted-invert)", marginBottom: 24 }}>
                Start the application now, or contact the Startup Centre team if you have a question
                first.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="/apply" className="btn btn-accent">
                  Apply <span className="arrow">→</span>
                </a>
                <a href="/contact" className="btn btn-ghost on-dark">
                  Contact us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
