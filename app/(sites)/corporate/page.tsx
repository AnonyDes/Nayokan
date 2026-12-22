import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { getContentRepository } from "@/platform/content";
import { onlyConfirmed } from "@/platform/content/governance";
import { SectionHeader } from "@/ui/components/section-header";
import { ProductPanels } from "@/sites/corporate/components/product-blocks";
import { SystemSection } from "@/sites/corporate/components/system-section";
import { MediaSlot } from "@/ui/components/media-slot";
import { FourWorlds } from "@/ui/components/four-worlds";
import { ContactStrip } from "@/ui/components/contact-details";
import { ProgrammeCard, programmeSlot, programmeStatus, PROGRAMME_WORLD_LABEL } from "@/ui/components/programme-card";
import { programmeHref } from "@/sites/corporate/programme-href";
import { getNamedIllustrative } from "@/ui/media/image-briefs";
import { TrainingPromo } from "@/ui/components/training-promo";

export const metadata: Metadata = {
  title: "Nayokan — Training and business support in Cameroon",
  description:
    "Find practical training, support for your business idea, and ways to partner with Nayokan in Cameroon.",
  alternates: canonical("/"),
};

// Hourly, so the training promo drops off once registration closes.
export const revalidate = 3600;

const TOPICS = ["Skills", "Production", "Markets", "Innovation", "Funding", "Hospitality"];

// Flagship programmes, in display order: the first leads, the rest support it.
const FLAGSHIP = [
  "agro-industrialization-export-systems-market-access",
  "local-manufacturing-sustainable-construction",
  "innovation-commercialization",
];

export default async function Home() {
  const repo = await getContentRepository();
  const [stories, partners, programmes, settings] = await Promise.all([
    repo.listStories({ site: "corporate", limit: 3 }),
    repo.listPartners("corporate", "partners-wall"),
    repo.listProgrammes({}),
    repo.getSiteSettings("corporate"),
  ]);

  // Named partners appear only once a partnership is confirmed (governance.ts).
  const confirmedPartners = onlyConfirmed(partners, "name").slice(0, 8);
  const [lead, ...supporting] = FLAGSHIP.map((slug) => programmes.find((p) => p.slug === slug)).filter(
    (p) => p !== undefined,
  );

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <h1 className="hero-title reveal">
              Helping people turn <em>skills</em> into jobs and businesses in{" "}
              <span className="hero-underline">Cameroon.</span>
            </h1>
            <p className="hero-lede reveal d1">
              Nayokan offers hands-on training and helps people develop business ideas. We welcome
              higher institutes, employers and investors who want to support that work.
            </p>
            <div className="hero-actions reveal d2">
              <a href={siteUrl("vti")} className="btn btn-primary" data-world-transition="vti">
                Find training
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a href={siteUrl("startup")} className="btn btn-ghost" data-world-transition="startup">
                Get startup support
              </a>
              <a href="/contact" className="btn btn-ghost">
                Contact
              </a>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-figure reveal">
              <MediaSlot slot="home-hero" fill eager tone="dark" />
              <div className="hero-figure-cap">
                <span className="meta">Fig. 001 —</span>
                Nayokan VTI computer lab · Yaoundé
              </div>
            </div>
          </div>
        </div>
        <div className="hero-topics" aria-hidden="true">
          {TOPICS.map((topic) => <span key={topic}>{topic}</span>)}
        </div>
      </section>

      <TrainingPromo />

      {/* OUR SERVICES: four cards, one link each */}
      <section className="worlds-anchor" id="services">
        <div className="wrap">
          <SectionHeader
            num="§ 02 — Our services"
            title="Our services."
            lead="Meet the four parts of Nayokan and see how each one can help."
          />
          <FourWorlds />
          <div className="worlds-anchor-foot">
            <span>VTI and the Startup Centre each have a dedicated Nayokan site</span>
            <a href="/what-we-do">Services overview →</a>
          </div>
        </div>
      </section>

      {/* WHAT WE MAKE: the two product lines */}
      <section className="home-products section" id="products">
        <div className="wrap">
          <SectionHeader
            num="§ 02b — Products"
            title={
              <>
                What we <em>make</em>.
              </>
            }
            lead="Bricks pressed at the NAMACS centre and foods packed by Agri Business: the work, shown in photos and film from the sites."
          />
          <ProductPanels compact />
          <div className="home-products-foot">
            <span>Order from either product page</span>
            <a href="/products">All products →</a>
          </div>
        </div>
      </section>

      {/* OPEN PROGRAMMES */}
      <section className="programmes section bg-bone">
        <div className="wrap">
          <SectionHeader
            num="§ 03 — Programmes"
            title="Training and startup programmes."
            lead="See what each programme covers and whether you can apply."
          />
          {lead && (
            <a href={programmeHref(lead)} className="flagship-lead reveal">
              <div className="flagship-lead-media">
                <MediaSlot
                  slot={programmeSlot(lead)}
                  media={lead.heroImage}
                  illustrative={getNamedIllustrative(`programme-${lead.slug}`, `Illustrative image for ${lead.name}.`)}
                  fill
                  variant="compact"
                  tone="dark"
                  sizes="(max-width: 899px) 100vw, 60vw"
                />
              </div>
              <div className="flagship-lead-body">
                <span className="meta on-dark">
                  Flagship · {PROGRAMME_WORLD_LABEL[lead.world]} · {programmeStatus(lead).label}
                </span>
                <h3>{lead.name}</h3>
                <p>{lead.summary}</p>
                <span className="link-inline on-dark">
                  Programme details <span className="arrow">→</span>
                </span>
              </div>
            </a>
          )}
          <div className="flagship-support">
            {supporting.map((p) => (
              <ProgrammeCard key={p.id} programme={p} href={programmeHref(p)} showWorld />
            ))}
          </div>
          <div className="prog-footer">
            <a href="/programmes" className="link-inline">
              View the full programme directory <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS: the pathway, shown once */}
      <SystemSection />

      {/* PARTNERS: shown only once a partnership is confirmed (governance.ts) */}
      {confirmedPartners.length > 0 && (
        <section className="partners section-tight">
          <div className="wrap">
            <div className="partners-inner">
              <div className="partners-head">
                <h2>Work with Nayokan.</h2>
                <p className="lead">
                  Higher institutes, government, development organisations and businesses can partner with us.
                </p>
              </div>
              <div className="partners-body">
                <div className="partners-grid" aria-label="Partner wordmarks">
                  {confirmedPartners.map((p) => (
                    <div className="partner-cell" key={p.id}>
                      {p.name}
                    </div>
                  ))}
                </div>
                <div className="partners-foot">
                  <a href="/partners" className="link-inline">
                    Partner with Nayokan <span className="arrow">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* LATEST NEWS */}
      <section className="stories section bg-bone">
        <div className="wrap">
          <SectionHeader
            num="§ 06 — News"
            title="Latest news."
            lead="See inside the training centre and learn more about the work behind our programmes."
          />
          <div className="stories-grid">
            {stories[0] && (
              <a href={`/news/${stories[0].slug}`} className="story story-featured reveal">
                <div className="story-featured-frame">
                  <MediaSlot slot="story-startup" media={stories[0].cover} fill tone="dark" variant="compact" />
                  <div className="story-featured-cap">
                    <span className="meta">Story 001 · Nayokan Association</span>
                    <h3>{stories[0].title}</h3>
                    <p className="story-lede">{stories[0].excerpt}</p>
                    <span className="link-inline on-dark">
                      Read the story <span className="arrow">→</span>
                    </span>
                  </div>
                </div>
              </a>
            )}
            <div className="stories-side">
              {stories.slice(1).map((s, i) => (
                <a key={s.id} href={`/news/${s.slug}`} className={`story story-small reveal d${i + 1}`}>
                  <div className="story-small-media">
                    <MediaSlot slot="story-startup" media={s.cover} fill variant="compact" />
                  </div>
                  <div className="story-small-body">
                    <span className="meta">Story {String(i + 2).padStart(3, "0")}</span>
                    <h4>{s.title}</h4>
                    <span className="story-cat">{s.world === "vti" ? "VTI · Note" : "Startup · Feature"}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <div className="prog-footer">
            <a href="/news" className="link-inline">
              All news <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <ContactStrip settings={settings} />
    </>
  );
}
