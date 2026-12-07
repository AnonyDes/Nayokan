import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { getContentRepository } from "@/platform/content";
import { EditorialHero } from "@/ui/components/editorial-hero";
import { onlyConfirmed } from "@/platform/content/governance";
import { PublishingNote } from "@/ui/components/publishing-note";
import { PortfolioDirectory } from "@/sites/startup/components/filters";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "A curated view of ventures currently working with the Startup Centre. Names, logos and financials are published only after venture consent.",
  alternates: canonical("/portfolio"),
};

export default async function Portfolio() {
  const repo = await getContentRepository();
  // Ventures are listed only with their consent.
  const ventures = onlyConfirmed(await repo.listVentures("startup"), "name");

  return (
    <>
      <EditorialHero
        crumbs={[
          { label: "Nayokan", href: siteUrl("corporate", "/") },
          { label: "Startup Centre", href: "/" },
          { label: "Portfolio" },
        ]}
        title={
          <>
            Ventures in the <em>ecosystem</em>.
          </>
        }
        lede="A curated view of ventures currently working with the Startup Centre."
        facts={[
          { label: "Directory", value: "Curated" },
          { label: "Disclosure", value: "Consent-only" },
        ]}
        slot="startup-portfolio"
        figure="Fig. — A clean technology startup team in their workshop in Yaoundé"
      />

      <section className="section">
        <div className="wrap">
          {ventures.length > 0 ? (
            <PortfolioDirectory ventures={ventures} />
          ) : (
            <PublishingNote
                title="Ventures are listed here only with their written consent."
                actions={
                  <>
                    <a href="/apply" className="btn btn-primary">
                      Apply as an innovator <span className="arrow">→</span>
                    </a>
                    <a href="/programme#pathway" className="btn btn-ghost">
                      The programme pathway
                    </a>
                  </>
                }
              >
                <p>
                  The Startup Centre works with ventures from higher institute research, independent
                  innovators and VTI clusters, at every stage of the pathway.
                </p>
              </PublishingNote>
          )}
        </div>
      </section>
    </>
  );
}
