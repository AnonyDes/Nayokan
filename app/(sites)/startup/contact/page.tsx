import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { getContentRepository } from "@/platform/content";
import { SubHero } from "@/ui/components/heroes";
import { ContactDetails } from "@/ui/components/contact-details";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach the Nayokan Startup Centre: contact details and where to send an enquiry.",
  alternates: canonical("/contact"),
};

// Contact details first, then the enquiry route. The Startup Centre has no
// enquiry form of its own yet, so enquiries go through the Nayokan enquiry
// form on nayokan.org; applications use /apply.
export default async function StartupContact() {
  const settings = await (await getContentRepository()).getSiteSettings("startup");

  return (
    <>
      <SubHero
        sec="§ Startup Centre · Contact"
        crumbs={[
          { label: "Nayokan", href: siteUrl("corporate", "/") },
          { label: "Startup Centre", href: "/" },
          { label: "Contact" },
        ]}
        title={
          <>
            Contact the <em>Startup Centre.</em>
          </>
        }
        lede="Questions about the programme, applying or partnering with the Centre."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <ContactDetails settings={settings} formHref="#form" />
        </div>
      </section>

      <section className="section" id="form" style={{ paddingTop: 0 }}>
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
                Send an{" "}
                <em style={{ fontStyle: "italic", fontWeight: 500, color: "var(--green)" }}>
                  enquiry
                </em>
                .
              </h2>
            </div>
            <div>
              <p style={{ color: "var(--muted-invert)", marginBottom: 24 }}>
                Enquiries go through the Nayokan enquiry form, which routes each one to the team
                responsible. To apply for startup support, use the application instead.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href={siteUrl("corporate", "/contact#form")} className="btn btn-accent">
                  Open the enquiry form <span className="arrow">→</span>
                </a>
                <a href="/apply" className="btn btn-ghost on-dark">
                  Apply
                </a>
                <a href="/how-to-apply" className="btn btn-ghost on-dark">
                  How to apply
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
