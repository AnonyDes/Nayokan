import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { CorpHero } from "@/ui/components/heroes";
import { SectionHeader } from "@/ui/components/section-header";
import { ContactDetails } from "@/ui/components/contact-details";
import { EnquiryForm } from "@/sites/corporate/components/forms";
import { getContentRepository } from "@/platform/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Nayokan: our contact details, who to contact for training, startup support, investment, hospitality and partnerships, and a general enquiry form.",
  alternates: canonical("/contact"),
};

// Who to contact for what (structure proposal, docs/architecture/ia-proposal.md).
// Each route sends the reader to the page and form built for that audience;
// anything else comes through the general form below.
const ROUTES = [
  { num: "01", title: "Training", desc: "Prospective trainees applying to Vocational Training Institute programmes.", action: "Apply to VTI", href: siteUrl("vti", "/apply"), crossSite: true },
  { num: "02", title: "Startup support", desc: "Entrepreneurs, researchers and founders applying to Startup Centre programmes.", action: "Apply to the Startup Centre", href: siteUrl("startup", "/apply"), crossSite: true },
  { num: "03", title: "Investment", desc: "Institutional investors, development finance partners and co-investors interested in Nayokan VC.", action: "Venture Capital enquiry", href: "/venture-capital#investors" },
  { num: "04", title: "Hospitality", desc: "Guests, visiting partners and delegations.", action: "Enquire about a stay", href: "/hospitality#enquire" },
  { num: "05", title: "Products", desc: "Builders ordering NAMACS bricks, and buyers of Agri Business foods.", action: "Order or enquire", href: "/products" },
  { num: "06", title: "Partnerships", desc: "Higher institutes, ministries, development organisations and corporate partners.", action: "Partner with Nayokan", href: "/partners" },
  { num: "07", title: "Anything else", desc: "Journalists, researchers, media outlets and any other enquiry.", action: "Use the enquiry form", href: "#form" },
];

const NEXT_STEPS = [
  { num: "01", title: "You send your enquiry", desc: "Tell us who you are and what you need. A few lines is enough." },
  { num: "02", title: "We route it", desc: "Your enquiry goes to the Nayokan team responsible for that area." },
  { num: "03", title: "The team replies", desc: "A member of that team replies to the email address you give us." },
];

export default async function Contact() {
  const repo = await getContentRepository();
  const settings = await repo.getSiteSettings("corporate");

  return (
    <>
      <CorpHero
        crumbs={[{ label: "Nayokan", href: "/" }, { label: "Contact" }]}
        title={
          <>
            Contact <em>Nayokan.</em>
          </>
        }
        lede="How to reach us, who to contact for what, and a general enquiry form."
      />

      <section className="section-tight">
        <div className="wrap">
          <ContactDetails settings={settings} formHref="#form" />
        </div>
      </section>

      <section className="contact-routes" aria-labelledby="contact-routes-title">
        <div className="wrap">
          <SectionHeader
            num="§ 02 — Who to contact for what"
            title={<span id="contact-routes-title">Who to contact for what.</span>}
            lead="Each route leads to the team, and the form, built for that enquiry."
          />
          <div className="routes-grid routes-grid--3">
            {ROUTES.map((r) => (
              <a key={r.num} href={r.href} className="route-card">
                <span className="meta">Route {r.num}</span>
                <h3 className="route-card-title">{r.title}</h3>
                <p className="route-desc">{r.desc}</p>
                <span className="route-email">
                  {r.action} <span aria-hidden="true">{r.crossSite ? "↗" : "→"}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-form-section" id="form">
        <div className="wrap">
          <div className="contact-form-grid">
            <div>
              <h2 style={{ marginTop: 16, fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "clamp(2.2rem,4vw,3.4rem)", letterSpacing: "-0.03em", lineHeight: 1 }}>
                General
                <br />
                enquiry.
              </h2>
              <p className="lead" style={{ marginTop: 24, maxWidth: "36ch" }}>
                Use this form if your enquiry doesn’t fit a specific route above, or if you’re not
                sure who to reach. We’ll route it internally.
              </p>
              <ol className="contact-steps" aria-label="What happens next">
                {NEXT_STEPS.map((step) => (
                  <li key={step.num}>
                    <span>{step.num}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
