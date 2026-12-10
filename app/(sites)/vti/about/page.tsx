import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { getContentRepository } from "@/platform/content";
import { WORLDS_DIRECTORY } from "@/platform/content/worlds";
import { EditorialHero } from "@/ui/components/editorial-hero";
import { SectionHeader } from "@/ui/components/section-header";
import { MediaSlot } from "@/ui/components/media-slot";
import { PublishingNote } from "@/ui/components/publishing-note";

export const metadata: Metadata = {
  title: "About VTI",
  description:
    "About the Nayokan Vocational Training Institute in Yaoundé, Cameroon: how it teaches, where it is, its partners, and where training leads, including the entrepreneurial clusters.",
  alternates: canonical("/about"),
};

const VTI = WORLDS_DIRECTORY.find((w) => w.world === "vti");

// How the VTI teaches (moved from the VTI home, "What you'll learn").
const APPROACH = [
  { num: "01", title: "Learn by doing", desc: "Practise making or processing products and see how they reach customers." },
  { num: "02", title: "Check quality at every step", desc: "Learn to check materials, equipment and finished work." },
  { num: "03", title: "Use digital tools", desc: "Use technology as part of the work you learn to do." },
  { num: "04", title: "Build a business", desc: "Explore support for your business idea at Nayokan’s Startup Centre." },
];

// After training: training → cluster formation → market (moved from /clusters).
const PATHWAY = [
  { num: "01", title: "Training", desc: "Graduates complete the relevant VTI programme aligned with the cluster sector.", tag: "VTI" },
  { num: "02", title: "Formation", desc: "Members formed into a working cluster with shared tooling, workspace and initial market pilots.", tag: "VTI · Cluster" },
  { num: "03", title: "Market", desc: "Cluster begins serving external customers with structured quality and pricing standards.", tag: "Cluster" },
];

const AGRO_SLUG = "agro-industrialization-export-systems-market-access";

export default async function VtiAbout() {
  const repo = await getContentRepository();
  const [clusters, programmes] = await Promise.all([repo.listClusters(), repo.listProgrammes({ site: "vti" })]);
  // Gloway is named only as the approved programme content words it, and only
  // while that programme is published.
  const agro = programmes.find((p) => p.slug === AGRO_SLUG);

  return (
    <>
      <EditorialHero
        crumbs={[{ label: "VTI", href: "/" }, { label: "About VTI" }]}
        title={
          <>
            About the <em>Vocational Training Institute</em>.
          </>
        }
        lede={`${VTI?.whatItIs ?? ""} ${VTI?.why ?? ""}`.trim()}
        slot="world-vti"
        figure="Fig. — Session in the VTI computer lab · Yaoundé"
      />

      <section className="feature" id="approach">
        <div className="wrap">
          <SectionHeader
            num="§ 01 — Approach"
            title="How we teach."
            lead="Build skills you can use at work or in a business of your own."
          />
          <div className="feature-grid">
            <div className="feature-body">
              <ul className="feature-list">
                {APPROACH.map((f) => (
                  <li key={f.num}>
                    <span className="fnum">{f.num}</span>
                    <div className="fbody">
                      <h4>{f.title}</h4>
                      <p>{f.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="feature-media feature-media--slot">
              <MediaSlot slot="programme-vti" ratio="4:5" variant="compact" sizes="(max-width: 899px) 100vw, 45vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-bone" id="location">
        <div className="wrap">
          <SectionHeader
            num="§ 02 — Location and facilities"
            title="Location and facilities."
            lead="The Nayokan Vocational Training Institute is in Yaoundé, Cameroon, where it launched its computer lab."
          />
          <PublishingNote
            eyebrow="Published once confirmed"
            title="The street address, opening hours and visiting arrangements will be published here once confirmed."
            actions={
              <a href="/contact" className="btn btn-primary">
                Contact the VTI team <span className="arrow">→</span>
              </a>
            }
          />
        </div>
      </section>

      <section className="section" id="partners">
        <div className="wrap">
          <SectionHeader num="§ 03 — Partners" title="Partners." />
          {agro && (
            <ul className="pdx-next" style={{ marginBottom: "var(--s-6)" }}>
              <li>
                <a href={`/programmes/${agro.slug}`}>
                  <span className="meta">Gloway</span>
                  <strong>{agro.name}</strong>
                  <span>Being developed by Nayokan Association with Gloway, Nayokan’s principal partner for agrobusiness and agro-food. Nayokan is a Gloway Education Partner.</span>
                </a>
              </li>
            </ul>
          )}
          <PublishingNote title="Other partners will be listed once each partnership is confirmed.">
            <p>Each partner is named here only once the partnership and its public wording have been agreed.</p>
          </PublishingNote>
        </div>
      </section>

      <section className="section bg-bone" id="pathway">
        <div className="wrap">
          <SectionHeader
            num="§ 04 — After training"
            title="After training."
            lead="Training is the first step in Nayokan’s ecosystem, which continues through incubation, financing and enterprise growth."
          />
          <div className="stage-rail stage-rail--3">
            {PATHWAY.map((s) => (
              <div className="rail-step" key={s.num}>
                <span className="rs-num">STEP {s.num}</span>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
                <span className="rs-tag">{s.tag}</span>
              </div>
            ))}
          </div>
          <ul className="pdx-next" style={{ marginTop: "var(--s-6)" }}>
            <li>
              <a href={siteUrl("startup")}>
                <span className="meta">Startup Centre ↗</span>
                <strong>Incubation</strong>
                <span>For participants whose work grows into an enterprise</span>
              </a>
            </li>
            <li>
              <a href={siteUrl("corporate", "/what-we-do")}>
                <span className="meta">Nayokan ↗</span>
                <strong>How the ecosystem fits together</strong>
                <span>The four worlds and the system that connects them</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="clusters" id="clusters">
        <div className="wrap">
          <SectionHeader
            num="§ 05 — Entrepreneurial Clusters"
            title="Where skills become enterprises."
            lead="Clusters are structured groups of VTI graduates and small enterprises collaborating around a common productive activity — sharing tools, market access and mentorship."
          />
          <div className="clusters-grid">
            {clusters.map((c, i) => (
              <article className="cluster-card" key={c.id}>
                <span className="cnum">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="cluster-card-title">{c.name}</h3>
                <p>{c.summary}</p>
                <span className="ctag">
                  {c.sector}
                  {c.statusLabel ? ` · ${c.statusLabel}` : ""}
                </span>
              </article>
            ))}
          </div>
          <div style={{ marginTop: "var(--s-6)" }}>
            <PublishingNote title="Member enterprises coming soon.">
              <p>
                Each enterprise joins through VTI training or a cluster referral, and works with the others on shared
                tools, market access and mentorship.
              </p>
            </PublishingNote>
          </div>
        </div>
      </section>
    </>
  );
}
