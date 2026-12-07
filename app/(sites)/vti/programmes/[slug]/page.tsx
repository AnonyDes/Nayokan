import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { getContentRepository } from "@/platform/content";
import { RichBlocks } from "@/ui/components/rich-blocks";
import { MediaSlot } from "@/ui/components/media-slot";
import { MetaRail } from "@/ui/components/meta-rail";
import { ProgrammeCard, programmeStatus } from "@/ui/components/programme-card";
import { getNamedIllustrative } from "@/ui/media/image-briefs";
import { VTI_INTEREST_HREF, programmeFacts, programmeSections } from "@/sites/vti/lib/programme-sections";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const repo = await getContentRepository();
  const p = await repo.getProgramme("vti", slug);
  if (!p) return {};
  return {
    title: p.seo?.title ?? p.name,
    description: p.seo?.description ?? p.summary,
    alternates: canonical(`/programmes/${slug}`),
  };
}

export default async function VtiProgrammeDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const repo = await getContentRepository();
  const [p, allProgrammes] = await Promise.all([repo.getProgramme("vti", slug), repo.listProgrammes({ site: "vti" })]);
  if (!p) notFound();

  const sections = programmeSections(p);
  const status = programmeStatus(p);
  const relatedProgrammes = allProgrammes.filter((x) => x.id !== p.id).slice(0, 3);

  return (
    <>
      <section className="pdx-hero">
        <div className="wrap">
          <div className="pdx-hero-head">
            <div>
              <h1 className="pdx-title">{p.name}.</h1>
            </div>
            <div>
              <p className="pdx-lede">{p.summary}</p>
              <span className={`pdx-status${status.open ? "" : " is-upcoming"}`}>
                {status.open ? "● " : "○ "}
                {status.label}
                {p.applicationOpen ? " · applications open" : ""}
              </span>
            </div>
          </div>
          <div className="pdx-media">
            <MediaSlot slot="programme-vti" media={p.heroImage} illustrative={getNamedIllustrative(`programme-${p.slug}`, `Illustrative image for ${p.name}.`)} ratio="21:9" eager tone="light" sizes="100vw" />
          </div>
          <div className="pdx-rail-wrap">
            <MetaRail items={programmeFacts(p)} />
          </div>
        </div>
      </section>

      <section className="pdx-body">
        <div className="wrap">
          <div className="pdx-body-inner">
            <div>
              {sections.map((s, i) => (
                <section className="pdx-section" key={s.key} aria-labelledby={`pdx-${i}`}>
                  <span className="pdx-section-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 id={`pdx-${i}`}>{s.title}</h2>
                    <RichBlocks blocks={s.blocks} />
                  </div>
                </section>
              ))}
            </div>
            <aside className="pdx-aside" aria-label="Apply">
              <div className="pdx-apply">
                <span className="meta on-dark">
                  {p.code ? `${p.code} · ` : ""}
                  {status.label}
                </span>
                <h3>{p.applicationOpen ? "Ready to apply?" : "Register your interest"}</h3>
                <p>
                  {p.applicationOpen
                    ? "Applications are reviewed by the VTI team, who will contact you about next steps."
                    : "Intake is not open yet. Tell the VTI team you are interested and they will be in touch."}
                </p>
                {p.applicationOpen ? (
                  <a href={`/apply?programme=${p.slug}`} className="btn btn-accent">
                    Apply to this programme <span className="arrow">→</span>
                  </a>
                ) : (
                  <a href={VTI_INTEREST_HREF} className="btn btn-accent">
                    Register interest <span className="arrow">→</span>
                  </a>
                )}
              </div>
              <div className="pdx-contact">
                <span className="meta">Questions</span>
                <p>
                  <a href="/contact" className="link-inline">
                    Ask the VTI admissions team <span className="arrow">→</span>
                  </a>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="pdx-clusters">
        <div className="wrap">
          <header className="section-header">
            <div>
              <h2>Where this connects.</h2>
            </div>
            <p className="lead">
              Training is the first step in Nayokan&rsquo;s ecosystem, which continues through incubation, financing and enterprise growth.
            </p>
          </header>
          <ul className="pdx-next">
            <li>
              <a href={siteUrl("startup")}>
                <span className="meta">Startup Centre ↗</span>
                <strong>Incubation</strong>
                <span>For participants whose work grows into an enterprise</span>
              </a>
            </li>
            <li>
              <a href="/about#pathway">
                <span className="meta">About VTI</span>
                <strong>After training</strong>
                <span>How training continues into clusters and enterprise</span>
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

      {relatedProgrammes.length > 0 && (
        <section className="pdx-related">
          <div className="wrap">
            <header className="section-header">
              <div>
                <h2>The other VTI programme.</h2>
              </div>
              <a href="/programmes" className="link-inline">
                All programmes <span className="arrow">→</span>
              </a>
            </header>
            <div className="ed-grid ed-grid--pair">
              {relatedProgrammes.map((x) => (
                <ProgrammeCard key={x.id} programme={x} href={`/programmes/${x.slug}`} waitlistHref={VTI_INTEREST_HREF} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
