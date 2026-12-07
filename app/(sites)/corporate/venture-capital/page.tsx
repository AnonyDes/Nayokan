import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { getContentRepository } from "@/platform/content";
import { WorldHero, WorldLocator } from "@/ui/components/heroes";
import { SectionHeader } from "@/ui/components/section-header";
import { onlyConfirmed } from "@/platform/content/governance";
import { MediaSlot } from "@/ui/components/media-slot";
import { RelatedStrip } from "@/ui/components/strips";
import { PublishingNote } from "@/ui/components/publishing-note";
import { VcPartnerForm } from "@/sites/corporate/components/forms";

export const metadata: Metadata = {
  title: "Venture Capital",
  description:
    "Nayokan Venture Capital: what we invest in, how the process works, the ventures we back, and how founders, investors and partners can get in touch.",
  alternates: canonical("/venture-capital"),
};

// One page for founders and investors (structure proposal,
// docs/architecture/ia-proposal.md). It merges the former /approach,
// /pipeline, /portfolio and /partner pages; next.config.ts redirects those
// URLs to the anchors below (#approach, #process, #portfolio, #investors).

const PILLARS = [
  {
    num: "01",
    title: "Productive capacity, not extraction.",
    desc: "Capital deployed into enterprises that build lasting productive capacity — not into speculation or extraction.",
    detail: ["Focus", "Long-term"],
  },
  {
    num: "02",
    title: "Ecosystem alignment.",
    desc: "Priority given to ventures graduating from Nayokan VTI and Startup Centre, or to enterprises operating within our clusters.",
    detail: ["Sourcing", "Ecosystem"],
  },
  {
    num: "03",
    title: "Patient, structured capital.",
    desc: "Structured instruments matched to the venture stage — revenue-based, convertible, equity — designed for productive-sector growth cycles.",
    detail: ["Instruments", "Flexible"],
  },
];

const SECTORS = [
  "Agri-food & post-harvest",
  "Digital services & fintech",
  "Manufacturing & industrial",
  "Health & wellness",
  "Renewable energy",
  "Productive hospitality",
];

const FOCUS: [string, string][] = [
  ["Stage focus", "Seed · Growth"],
  ["Instrument", "Flexible"],
  ["Geography", "Cameroon · CEMAC"],
];

// The review path every venture follows. Process only; no named ventures.
const REVIEW = [
  { num: "01", title: "Referral or enquiry", desc: "Ventures arrive from the Startup Centre, VTI clusters or a direct enquiry from a founder or co-investor." },
  { num: "02", title: "Screening", desc: "Fit with the productive-capacity thesis: what the enterprise builds, who it employs, which market it serves." },
  { num: "03", title: "Readiness review", desc: "Business model, unit economics and governance, reviewed with the venture and its mentors." },
  { num: "04", title: "Structuring", desc: "An instrument matched to the venture's stage and growth cycle, agreed with any co-investors." },
  { num: "05", title: "Portfolio support", desc: "Continued access to training, mentorship, markets and hospitality assets across the ecosystem." },
];

// What the public portfolio discloses, and when. Governance, not figures.
const DISCLOSURE = [
  ["Venture names", "With each venture's consent"],
  ["Stage and sector", "Once a venture is named"],
  ["Ticket sizes", "At close, with investor and venture consent"],
  ["Pipeline figures", "Once verified"],
];

const MONO = { fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--green-deep)", letterSpacing: "0.14em" } as const;
const H4 = { fontFamily: "var(--font-heading)", fontWeight: 700, letterSpacing: "-0.02em" } as const;

export default async function VentureCapital() {
  const repo = await getContentRepository();
  // Only ventures that have consented to being named are ever listed.
  const ventures = onlyConfirmed(await repo.listVentures("corporate", "venture_capital"), "name");

  return (
    <>
      <WorldHero
        crumbs={[
          { label: "Nayokan", href: "/" },
          { label: "Services", href: "/what-we-do" },
          { label: "Venture Capital" },
        ]}
        title={
          <>
            Capital for
            <br />
            <em>productive</em> enterprises.
          </>
        }
        lede="Nayokan Venture Capital provides structured capital pathways for Cameroonian enterprises with productive potential, sourced from within our ecosystem and from selected institutional partnerships."
        actions={
          <>
            <a href="#approach" className="btn btn-ghost">
              What we invest in <span className="arrow">→</span>
            </a>
            <a href="#investors" className="btn btn-accent">
              Get in touch
            </a>
          </>
        }
        figure={
          <div className="vc-hero-photo-wrap">
            <MediaSlot slot="vc-hero" ratio="4:5" tone="navy" variant="compact" eager caption />
          </div>
        }
      />

      <WorldLocator on={[5, 6]} />

      {/* WHAT WE INVEST IN */}
      <section className="vc-approach" id="approach" aria-labelledby="vc-approach-title">
        <div className="wrap">
          <SectionHeader
            num="§ 01 — What we invest in"
            title={
              <span id="vc-approach-title">
                What we
                <br />
                invest in.
              </span>
            }
            lead="Nayokan VC does not invest in isolation. Capital is deployed alongside training, mentorship, market access and productive-asset development from the wider ecosystem."
          />
          <div className="vc-pillars">
            {PILLARS.map((p) => (
              <article className="vc-pillar" key={p.num}>
                <span className="num">Principle {p.num}</span>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
                <div className="vc-pillar-detail">
                  <span>{p.detail[0]}</span>
                  <span>{p.detail[1]}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="spec-grid" style={{ alignItems: "start", marginTop: 64 }}>
            <div className="spec-head">
              <h3>
                Where we
                <br />
                deploy capital.
              </h3>
            </div>
            <div>
              <div className="sub-3col-grid-responsive">
                {SECTORS.map((s, i) => (
                  <div key={s} style={{ background: "var(--bone)", padding: "32px 24px" }}>
                    <div style={MONO}>SECTOR {String(i + 1).padStart(2, "0")}</div>
                    <h4 style={{ ...H4, fontSize: "1.15rem", marginTop: 8 }}>{s}</h4>
                  </div>
                ))}
              </div>
              <div style={{ border: "1px solid var(--line)", background: "var(--bone)", padding: 32, marginTop: 24 }}>
                <div className="vc-spec-row">
                  {FOCUS.map(([k, v]) => (
                    <div key={k}>
                      <span className="meta" style={{ color: "var(--muted)" }}>{k}</span>
                      <div style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.4rem", letterSpacing: "-0.03em", marginTop: 6 }}>
                        {v}
                      </div>
                    </div>
                  ))}
                </div>
                <p style={{ marginTop: 24, color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.55, maxWidth: "64ch" }}>
                  Precise ticket ranges and instrument terms are agreed at term-sheet stage and vary
                  by venture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW THE PROCESS WORKS */}
      <section className="vc-pipeline" id="process" aria-labelledby="vc-process-title">
        <div className="wrap">
          <SectionHeader
            num="§ 02 — How it works"
            title={
              <span id="vc-process-title">
                From referral
                <br />
                to portfolio.
              </span>
            }
            lead="Every venture follows the same review path."
          />
          <ol className="vc-review">
            {REVIEW.map((r) => (
              <li key={r.num}>
                <span className="vc-review-num">{r.num}</span>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PORTFOLIO: consented ventures only */}
      <section className="section" id="portfolio" aria-labelledby="vc-portfolio-title">
        <div className="wrap">
          <SectionHeader
            num="§ 03 — Portfolio"
            title={
              <span id="vc-portfolio-title">
                Ventures we <em>back</em>.
              </span>
            }
            lead="Only ventures that have consented to disclosure appear by name. Financial detail is never published before close."
          />
          {ventures.length > 0 ? (
            <div className="vc-table vc-table--compact">
              <div className="vc-thead">
                <span>Ref.</span>
                <span>Venture</span>
                <span>Sector</span>
                <span>Stage</span>
              </div>
              {ventures.map((v) => (
                <div className="vc-trow" key={v.id}>
                  <span className="vid">{v.code}</span>
                  <div className="vname">
                    {v.name}
                    <small>{v.description}</small>
                  </div>
                  <span className="vcol">{v.sector}</span>
                  <span className={`vstage ${v.stage === "Growth" ? "growth" : "seed"}`}>{v.stage}</span>
                </div>
              ))}
            </div>
          ) : (
            <PublishingNote
              title="Ventures are listed here only with their written consent."
              actions={
                <a href="#investors" className="btn btn-ghost">
                  Get in touch
                </a>
              }
            >
              <p>
                Nayokan VC backs enterprises that build lasting productive capacity, most of them
                sourced from the VTI clusters and the Startup Centre.
              </p>
            </PublishingNote>
          )}
          <div style={{ background: "var(--bone)", padding: "clamp(20px, 4vw, 32px)", border: "1px solid var(--line)", marginTop: 40 }}>
            <span className="meta">What we publish, and when</span>
            <dl className="vc-disclosure">
              {DISCLOSURE.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* FOUNDERS, INVESTORS AND PARTNERS */}
      <section className="vc-enquiry" id="investors" aria-labelledby="vc-investors-title">
        <div className="wrap">
          <div className="vc-enquiry-grid">
            <div className="vc-enquiry-body">
              <h2 id="vc-investors-title" style={{ marginTop: 16 }}>
                Begin a<br />
                <em>conversation.</em>
              </h2>
              <p className="lead on-dark" style={{ color: "var(--muted-invert)", marginTop: 24 }}>
                Nayokan VC works with institutional investors, development finance partners,
                co-investors, corporate partners, higher institutes and entrepreneurs aligned with
                productive-sector development in Central Africa. Partnership conversations begin
                with a written brief.
              </p>
              <div className="cta-contact">
                <div>
                  <span className="meta on-dark">Investors and partners</span>
                  <span>Use the enquiry form</span>
                </div>
                <div>
                  <span className="meta on-dark">Founders</span>
                  <span>
                    Choose “Entrepreneur” in the form, or{" "}
                    <a href={siteUrl("startup", "/apply")} data-world-transition="startup">
                      apply to the Startup Centre ↗
                    </a>
                  </span>
                </div>
              </div>
            </div>
            <div style={{ background: "var(--bone)", padding: "clamp(28px, 4vw, 48px) clamp(20px, 3.5vw, 40px)" }}>
              <VcPartnerForm />
            </div>
          </div>
        </div>
      </section>

      <RelatedStrip
        title="Continue through the ecosystem"
        items={[
          { meta: "World 01", label: "Vocational Training Institute", href: siteUrl("vti", "/") },
          { meta: "World 02", label: "Startup Centre", href: siteUrl("startup", "/") },
          { meta: "World 04", label: "Hospitality", href: "/hospitality" },
        ]}
      />
    </>
  );
}
