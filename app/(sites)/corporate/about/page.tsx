import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { getContentRepository } from "@/platform/content";
import { EditorialHero } from "@/ui/components/editorial-hero";
import { SectionHeader } from "@/ui/components/section-header";
import { onlyConfirmed } from "@/platform/content/governance";
import type { Partner } from "@/platform/content/types";
import { MediaSlot } from "@/ui/components/media-slot";
import { ImpactMeasureNote } from "@/ui/components/impact-measure-note";
import { PublishingNote } from "@/ui/components/publishing-note";
import { BigMetric, isPublished, type PublishedMetric } from "@/sites/corporate/components/metrics";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nayokan is a Cameroonian development institution: our mission and values, leadership, timeline, how we measure impact, and our partners.",
  alternates: canonical("/about"),
};

const VALUES = [
  {
    num: "01",
    lead: "Institution",
    sub: "over improvisation.",
    desc: "We build systems that outlast individuals. Repeatable processes, documented governance, transparent decisions.",
    tag: "System Architecture",
  },
  {
    num: "02",
    lead: "Evidence",
    sub: "over exaggeration.",
    desc: "We only publish what we can verify. Marketing claims are held to the same evidentiary standard as reports.",
    tag: "Evidentiary Standard",
  },
  {
    num: "03",
    lead: "People",
    sub: "over programmes.",
    desc: "Programmes are the tools. Individual human capability — its formation, dignity and productive expression — is the goal.",
    tag: "Human Capability",
  },
  {
    num: "04",
    lead: "Production",
    sub: "over performance.",
    desc: "We measure ourselves by the productive activity we create in Cameroon — not by presentations, prizes or PR.",
    tag: "Tangible Output",
  },
  {
    num: "05",
    lead: "Partnership",
    sub: "over paternalism.",
    desc: "We work with higher institutes, ministries and communities as equals. Local knowledge is the starting point, not a footnote.",
    tag: "Equality & Respect",
  },
  {
    num: "06",
    lead: "Long horizon",
    sub: "over short signal.",
    desc: "Building a productive economy takes decades. We are structured to be here for them.",
    tag: "Multi-Decade Horizon",
  },
];

// Milestones in order. A year is shown only once it is confirmed against
// Nayokan's records; until then the milestone carries its phase number.
const TIMELINE: { year?: string; title: string; desc: string }[] = [
  { title: "Nayokan Association founded.", desc: "The founding team convenes around the conviction that Cameroon needs connected institutions for skills, enterprise and capital." },
  { title: "First programme concepts.", desc: "Early curriculum design for the Vocational Training Institute, and first partnership conversations with Cameroonian institutions." },
  { title: "The VTI opens its doors.", desc: "The Nayokan Vocational Training Institute launches its computer lab in Yaoundé." },
  { title: "Startup Centre established.", desc: "The Startup Centre formalises the commercialization pathway from research to venture." },
  { year: "2026", title: "Ecosystem consolidation.", desc: "Venture Capital and Hospitality are structured as full divisions, and the Nayokan digital ecosystem launches with this website." },
];

// How a figure reaches the impact section. Process, not claims.
const EVIDENCE_STEPS = [
  { num: "01", title: "Recorded", desc: "Each division records its own activity: cohorts, ventures, investments and stays." },
  { num: "02", title: "Reconciled", desc: "Figures are checked against source records, such as registers, agreements and accounts." },
  { num: "03", title: "Reviewed", desc: "An editorial and governance review confirms the figure and how it is described." },
  { num: "04", title: "Published", desc: "Only then does the number appear here, with the division that reports it." },
];

const CORE_METRIC_SUBS = ["Vocational training", "Programmes", "Enterprises", "Partnerships"];

// How Nayokan works with each kind of partner. Named partners appear only
// once a partnership is confirmed (governance.ts); until then this section
// describes the relationships Nayokan builds, never who it has them with.
const PARTNER_KINDS: { category: Partner["category"]; label: string; desc: string }[] = [
  { category: "university", label: "Higher Institutes & research", desc: "Help students and researchers turn ideas into products." },
  { category: "government", label: "Ministries & public sector", desc: "Align training with national skills priorities." },
  { category: "development", label: "Development partners", desc: "Design, fund and evaluate programmes together." },
  { category: "corporate", label: "Businesses", desc: "Offer work placements, help businesses reach customers and invest together." },
];

export default async function About() {
  const repo = await getContentRepository();
  const [people, coreMetrics, partners] = await Promise.all([
    repo.listPeople("corporate", "leadership"),
    repo.listMetrics({ keys: ["m-people-trained", "m-programmes", "m-enterprises", "m-partners"] }),
    repo.listPartners("corporate", "partners-wall"),
  ]);
  // Only people Nayokan has confirmed by name are published.
  const leaders = onlyConfirmed(people, "name");
  const confirmedPartners = onlyConfirmed(partners, "name").slice(0, 8);
  // Only verified figures are drawn; unverified measures get no empty tile.
  const verifiedMetrics = coreMetrics
    .map((metric, i) => ({ metric, sub: CORE_METRIC_SUBS[i] }))
    .filter((entry): entry is { metric: PublishedMetric; sub: string } => isPublished(entry.metric));

  return (
    <>
      <EditorialHero
        crumbs={[{ label: "Nayokan", href: "/" }, { label: "About" }]}
        title={
          <>
            A Cameroonian institution,
            <br />
            <em>built</em> for the long term.
          </>
        }
        lede="Nayokan is a development ecosystem connecting vocational training, entrepreneurship, innovation and capital — designed as one working system for building productive capacity in Cameroon."
        slot="about-origin"
        figure="Fig. — Nayokan leadership and founding team · Yaoundé"
      />

      {/* STORY */}
      <section className="two-col">
        <div className="two-col-inner">
          <aside className="two-col-side">
            <h3>Where Nayokan came from.</h3>
            <p>
              Nayokan was founded as an association with the conviction that Cameroon needed
              institutions capable of connecting capability, production and capital in one system.
            </p>
            <div className="about-side-photo">
              <MediaSlot slot="about-people" ratio="4:3" caption />
            </div>
          </aside>
          <div className="two-col-body">
            <p className="lede">
              Cameroon does not lack talent. It does not lack ideas, entrepreneurship or ambition. What
              has often been missing is <em>institutional infrastructure</em> — the connective tissue
              between skill, enterprise, market and capital.
            </p>
            <p>
              Nayokan was founded to build that infrastructure. Our motto —{" "}
              <em>« Skills for Industrialisation »</em> — reflects a specific conviction: that a
              country becomes productive not through isolated programmes, but through connected systems
              that carry capability all the way through to lasting economic value.
            </p>
            <p>
              Our four worlds — VTI, Startup Centre, Venture Capital and Hospitality — are not four
              separate organisations. They are four operating arms of the same institution, each
              covering a stage of the same productive pathway.
            </p>
            <blockquote>
              Skills alone are not enough. <em>Systems create lasting value.</em>
            </blockquote>
            <h3>The Nayokan approach</h3>
            <p>
              Every Nayokan programme is designed to feed the next stage of the ecosystem. VTI
              graduates enter entrepreneurial clusters. Clusters become ventures. Ventures move into
              the Startup Centre for commercialization. Commercialised ventures access Venture Capital.
              Productive assets are anchored in Hospitality.
            </p>
            <p>
              The result is that a young Cameroonian entering VTI today can — through a single
              institution — progress from certified skill to productive enterprise to funded venture,
              without ever leaving the ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values">
        <div className="wrap">
          <SectionHeader
            num="§ 02 — Values"
            onDark
            title="What we hold to."
            lead="Six principles that shape how Nayokan operates — internally and with every partner, applicant and community we work with."
          />
          <div className="values-grid">
            {VALUES.map((v) => (
              <div className="value-card" key={v.num}>
                <div className="value-card-glow-bar" />
                <span className="value-watermark" aria-hidden="true">{v.num}</span>
                <div className="value-card-header">
                  <span className="value-badge">
                    <span className="value-dot" />
                    Principle {v.num}
                  </span>
                </div>
                <h4 className="value-title">
                  {v.lead} <em>{v.sub}</em>
                </h4>
                <p className="value-desc">{v.desc}</p>
                <div className="value-footer">
                  <span className="value-tag">{v.tag}</span>
                  <span className="value-arrow" aria-hidden="true">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="leadership">
        <div className="wrap">
          <SectionHeader
            num="§ 03 — Leadership"
            title="The people leading Nayokan."
            lead="The people leading and advising Nayokan. Division leads are introduced here as each appointment is announced."
          />
          <div className={`leadership-grid${leaders.length <= 2 ? " leadership-grid--feature" : ""}`}>
            {leaders.map((p) => (
              <article className="leader-card" key={p.id}>
                {p.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="leader-portrait leader-portrait--photo" src={p.photo.src} alt={p.photo.alt} width={p.photo.width} height={p.photo.height} loading="lazy" />
                ) : (
                  <div className="leader-portrait" aria-hidden="true">
                    {p.initials}
                  </div>
                )}
                <div>
                  <div className="leader-name">{p.name}</div>
                  <div className="leader-role">{p.position}</div>
                  {p.bio && <p className="leader-bio">{p.bio}</p>}
                </div>
                <div className="leader-tag">{p.division}</div>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 32, textAlign: "right" }}>
            <a href="/contact" className="link-inline">
              Contact Nayokan <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="timeline">
        <div className="wrap">
          <SectionHeader
            num="§ 04 — Story"
            title="A working timeline."
            lead="Nayokan is a young institution with long-term intent."
            onDark
          />
          <div className="timeline-track">
            {TIMELINE.map((t, i) => (
              <div className="timeline-item" key={t.title}>
                <span className={`timeline-year${t.year ? "" : " is-phase"}`}>
                  {t.year ?? `Phase ${String(i + 1).padStart(2, "0")}`}
                </span>
                <div className="timeline-body">
                  <h4>{t.title}</h4>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR IMPACT: how we measure it, and verified figures once they exist */}
      <section className="big-metrics" id="impact" aria-labelledby="impact-title">
        <div className="wrap">
          <SectionHeader
            num="§ 05 — Our impact"
            title={<span id="impact-title">Our impact.</span>}
            lead="Four core measures across the ecosystem. Figures appear only once verified, never estimated."
          />
          {verifiedMetrics.length > 0 ? (
            <div className="big-metrics-grid">
              {verifiedMetrics.map(({ metric, sub }, i) => (
                <BigMetric key={metric.id} metric={metric} index={i} sub={sub} />
              ))}
            </div>
          ) : (
            <ImpactMeasureNote>
              <p>The measures we will report on: {coreMetrics.map((m) => m.label).join(", ")}.</p>
            </ImpactMeasureNote>
          )}
        </div>
      </section>

      <section className="section bg-ink impact-process" aria-labelledby="impact-steps-title">
        <div className="wrap">
          <SectionHeader
            num="§ 06 — Verification framework"
            onDark
            title={
              <span id="impact-steps-title">
                Four steps
                <br />
                before a number.
              </span>
            }
            lead="The same standard applies to every figure on every Nayokan site, from a cohort count to capital deployed."
          />
          <ol className="impact-steps">
            {EVIDENCE_STEPS.map((step) => (
              <li key={step.num}>
                <span>{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
          <PublishingNote
            onDark
            eyebrow="Reports"
            title="Annual reports and evaluations."
            actions={
              <a href="/contact" className="btn btn-ghost on-dark">
                Request information <span className="arrow">→</span>
              </a>
            }
          />
        </div>
      </section>

      {/* PARTNERS */}
      <section className="partners section-tight" id="partners">
        <div className="wrap">
          <div className="partners-inner">
            <div className="partners-head">
              <h2>Work with Nayokan.</h2>
              <p className="lead">
                Higher institutes, government, development organisations and businesses can partner with us.
              </p>
            </div>
            <div className="partners-body">
              {confirmedPartners.length > 0 ? (
                <div className="partners-grid" aria-label="Partner wordmarks">
                  {confirmedPartners.map((p) => (
                    <div className="partner-cell" key={p.id}>
                      {p.name}
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="partner-kinds" aria-label="How Nayokan works with partners">
                  {PARTNER_KINDS.map((k) => (
                    <li key={k.category}>
                      <h3>{k.label}</h3>
                      <p>{k.desc}</p>
                    </li>
                  ))}
                </ul>
              )}
              <div className="partners-foot">
                <a href="/partners" className="link-inline">
                  Partners <span className="arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
