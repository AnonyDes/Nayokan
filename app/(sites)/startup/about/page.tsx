import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { getContentRepository } from "@/platform/content";
import { STARTUP_CENTRE_COPY } from "@/platform/content/worlds";
import { onlyConfirmed } from "@/platform/content/governance";
import { EditorialHero } from "@/ui/components/editorial-hero";
import { SectionHeader } from "@/ui/components/section-header";
import { MediaSlot } from "@/ui/components/media-slot";
import { PublishingNote } from "@/ui/components/publishing-note";
import { RelatedStrip, WORLD_LINKS } from "@/ui/components/strips";
import { MentorKinds } from "@/sites/startup/components/mentor-kinds";

export const metadata: Metadata = {
  title: "About the Startup Centre",
  description: `${STARTUP_CENTRE_COPY.whatItIs} Higher institute partnerships, mentors and the ventures the Centre works with.`,
  alternates: canonical("/about"),
};

const ABOUT = [
  { label: "Why", desc: STARTUP_CENTRE_COPY.why },
  { label: "For", desc: STARTUP_CENTRE_COPY.audience },
  { label: "Within Nayokan", desc: STARTUP_CENTRE_COPY.systemFit },
];

// Innovation in practice: illustrative photography for the Startup Centre's
// world (founders, prototypes, mentoring), until Nayokan's own is supplied.
const PRACTICE: { slot: "startup-programme-hero" | "startup-commercialization" | "world-startup"; label: string }[] = [
  { slot: "startup-programme-hero", label: "001 · Founders at work" },
  { slot: "startup-commercialization", label: "002 · Prototype to product" },
  { slot: "world-startup", label: "003 · Mentorship" },
];

// Higher institute partnerships (from the former /university-partnerships page).
// Framework, not a partner list: institutions are named only once a
// partnership is confirmed.
const GAINS = [
  { title: "Commercialization pathway", desc: "A defined route from research output to venture — end-to-end, with milestones the higher institute can co-govern." },
  { title: "Structured IP framework", desc: "A common licensing and revenue framework designed for Cameroonian institutions — not imported wholesale from elsewhere." },
  { title: "Equity participation", desc: "Higher institutes retain participation in the ventures they help commercialize, on transparent terms agreed at inception." },
  { title: "Student & researcher paths", desc: "Concrete post-degree pathways for students and researchers — cohorts, mentorships, employment." },
];

const PROVIDES = [
  { num: "P/01", desc: "Programme delivery — the structured commercialization cohort, mentors, tooling, milestone reviews." },
  { num: "P/02", desc: "Commercialization framework — the codified pathway from research to venture." },
  { num: "P/03", desc: "Ecosystem access — routes into Nayokan VC, VTI clusters, hospitality operations and partners." },
  { num: "P/04", desc: "Governance & reporting — transparent shared governance and periodic reporting to partner higher institutes." },
];

const rowLabel = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.75rem",
  letterSpacing: "0.14em",
  color: "var(--green-deep)",
  textTransform: "uppercase",
} as const;

export default async function StartupAbout() {
  const repo = await getContentRepository();
  const [mentors, ventures, institutes] = await Promise.all([
    repo.listMentors(),
    repo.listVentures("startup"),
    repo.listPartners("startup", "university-wall"),
  ]);
  // Mentors, ventures and higher institutes are named only with their consent.
  const confirmedMentors = onlyConfirmed(mentors, "name");
  const confirmedVentures = onlyConfirmed(ventures, "name");
  const partners = onlyConfirmed(institutes, "name");

  return (
    <>
      <EditorialHero
        crumbs={[
          { label: "Nayokan", href: siteUrl("corporate", "/") },
          { label: "Startup Centre", href: "/" },
          { label: "About" },
        ]}
        title={
          <>
            About the <em>Startup Centre</em>.
          </>
        }
        lede={STARTUP_CENTRE_COPY.whatItIs}
        slot="world-startup"
        figure="Fig. — Student founders testing a prototype with a mentor"
      />

      {/* 1. What the Centre is */}
      <section className="section" id="what">
        <div className="wrap">
          <div className="spec-grid" style={{ alignItems: "start", marginBottom: 64 }}>
            <div className="spec-head">
              <h2>
                What the
                <br />
                Centre is.
              </h2>
            </div>
            <div>
              {ABOUT.map((a) => (
                <div key={a.label} className="stage-num-row">
                  <span style={rowLabel}>{a.label}</span>
                  <p style={{ color: "var(--ink)", fontSize: "0.98rem", lineHeight: 1.55 }}>{a.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="spec-grid" style={{ alignItems: "start" }}>
            <div className="spec-head">
              <h2>
                What we
                <br />
                offer.
              </h2>
            </div>
            <div>
              <div className="sub-2col-grid">
                {STARTUP_CENTRE_COPY.offers.map((o, i) => (
                  <div className="deliver-card" key={o}>
                    <span className="meta">{String(i + 1).padStart(2, "0")}</span>
                    <p style={{ color: "var(--ink)", fontSize: "0.98rem" }}>{o}</p>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 24 }}>
                <a href="/programme" className="link-inline">
                  The programme <span className="arrow" aria-hidden="true">→</span>
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Innovation in practice */}
      <section className="sc-practice" aria-label="Innovation in practice">
        {PRACTICE.map((f) => (
          <figure key={f.slot} className="sc-practice-frame">
            <MediaSlot slot={f.slot} fill variant="compact" tone="dark" sizes="(max-width: 699px) 100vw, 34vw" />
            <figcaption>{f.label}</figcaption>
          </figure>
        ))}
      </section>

      {/* 2. Higher institute partnerships (absorbs /university-partnerships) */}
      <section className="univ" id="higher-institutes" aria-labelledby="higher-institutes-h">
        <div className="wrap">
          <div className="univ-grid">
            <div>
              <h2 id="higher-institutes-h" style={{ marginTop: 16 }}>
                A structured
                <br />
                path from research
                <br />
                to enterprise.
              </h2>
              <p className="univ-lede">
                Nayokan partners with Cameroonian higher institutes and research institutions to turn
                academic outputs into ventures — with a common framework for IP, revenue, and
                long-term equity.
              </p>
              <div style={{ marginTop: 32 }}>
                <a href="#partner" className="btn btn-accent">
                  Partner as a higher institute <span className="arrow">→</span>
                </a>
              </div>
            </div>
            <div>
              <span className="meta on-dark" style={{ display: "block", marginBottom: 16 }}>
                What higher institutes gain
              </span>
              <ul className="univ-framework">
                {GAINS.map((g) => (
                  <li key={g.title}>
                    <h3>{g.title}</h3>
                    <p>{g.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="spec-grid" style={{ alignItems: "start", marginBottom: 64 }}>
            <div className="spec-head">
              <h3>
                The Startup Centre
                <br />
                brings four things
                <br />
                to the table.
              </h3>
            </div>
            <div>
              {PROVIDES.map((p) => (
                <div key={p.num} className="step-num-row">
                  <span style={{ ...rowLabel, textTransform: undefined }}>{p.num}</span>
                  <p style={{ color: "var(--ink)", fontSize: "0.98rem", lineHeight: 1.55 }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="spec-grid" style={{ alignItems: "start", marginBottom: 64 }}>
            <div className="spec-head">
              <h3>
                Partner
                <br />
                institutions.
              </h3>
            </div>
            <div>
              {partners.length > 0 ? (
                <div className="partner-wall">
                  {partners.map((p) => (
                    <div className="pw-cell" key={p.id}>
                      <span className="pw-tag">{p.tag}</span>
                      <span className="pw-name">{p.name}</span>
                      <small style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{p.location}</small>
                    </div>
                  ))}
                </div>
              ) : (
                <PublishingNote title="Partner institutions are named here once each partnership is agreed.">
                  <p>
                    The Startup Centre works with public higher institutes, applied institutions and research
                    ministries on a shared framework for IP, revenue and equity.
                  </p>
                </PublishingNote>
              )}
            </div>
          </div>

          {/* Partner conversation */}
          <div
            id="partner"
            className="cta-split-block"
            style={{
              background: "var(--ink)",
              color: "var(--paper)",
              padding: "clamp(36px, 5vw, 56px) clamp(20px, 4vw, 40px)",
            }}
          >
            <div>
              <h3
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
                Begin a conversation
                <br />
                about{" "}
                <em style={{ fontStyle: "italic", fontWeight: 500, color: "var(--green)" }}>
                  institutional
                </em>{" "}
                partnership.
              </h3>
            </div>
            <div>
              <p style={{ color: "var(--muted-invert)", marginBottom: 24 }}>
                Higher institute partnerships begin with a working conversation. We ask that you nominate
                a partnership lead who can speak both to research and to commercialization intent.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="/contact" className="btn btn-accent">
                  Partner as a higher institute <span className="arrow">→</span>
                </a>
                <a href="/programme" className="btn btn-ghost on-dark">
                  See the programme
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mentors */}
      <section className="mentors" id="mentors">
        <div className="wrap">
          <SectionHeader
            title={
              <>
                Working with people
                <br />
                who have built.
              </>
            }
            lead="Nayokan Startup Centre mentors are researchers, founders, operators and investors with lived experience in African markets."
          />
          {confirmedMentors.length > 0 ? (
            <div className="mentors-grid">
              {confirmedMentors.slice(0, 4).map((m) => (
                <article className="mentor-card" key={m.id}>
                  <div className="mentor-portrait">{m.initials}</div>
                  <div className="mentor-name">{m.name}</div>
                  <div className="mentor-role">{m.role}</div>
                  <div className="mentor-tag">{m.expertise.join(" · ")}</div>
                </article>
              ))}
            </div>
          ) : (
            <MentorKinds />
          )}
          <div style={{ textAlign: "right", marginTop: 32 }}>
            <a href="/mentors" className="link-inline">
              Mentors <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Team and ventures: named only with consent */}
      <section className="section" id="team">
        <div className="wrap">
          {confirmedVentures.length > 0 && (
            <div style={{ marginBottom: 64 }}>
              <SectionHeader title="Ventures in the ecosystem." lead="Ventures working with the Startup Centre." />
              <div className="portfolio-grid">
                {confirmedVentures.slice(0, 6).map((v) => (
                  <article className="port-card" key={v.id}>
                    <div className="port-header">
                      <div className="port-logo">{v.code}</div>
                      {v.listingStatus === "active" && <span className="port-status">● Active</span>}
                    </div>
                    <h3 className="port-card-title">{v.name}</h3>
                    <p>{v.description}</p>
                    <div className="port-tags">
                      <span className="port-tag">{v.sector}</span>
                      <span className="port-tag">{v.stage}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
          <PublishingNote
            title={
              confirmedVentures.length > 0
                ? "The Startup Centre team is introduced here once each person has agreed."
                : "The Startup Centre team and the ventures it works with are named here once each has agreed."
            }
            actions={
              <>
                <a href="/portfolio" className="btn btn-primary">
                  Portfolio <span className="arrow" aria-hidden="true">→</span>
                </a>
                <a href="/mentors" className="btn btn-ghost">
                  Mentors
                </a>
              </>
            }
          />
        </div>
      </section>

      <RelatedStrip
        items={[WORLD_LINKS.vti, WORLD_LINKS.vc, WORLD_LINKS.hospitality].map((w) => ({
          ...w,
          href: w.href.startsWith("/") ? siteUrl("corporate", w.href) : w.href,
        }))}
      />
    </>
  );
}
