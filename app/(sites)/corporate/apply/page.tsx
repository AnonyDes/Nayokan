import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { WORLDS_DIRECTORY } from "@/platform/content/worlds";
import { CorpHero } from "@/ui/components/heroes";

export const metadata: Metadata = {
  title: "Apply",
  description:
    "Apply to Nayokan: choose vocational training at the Vocational Training Institute or startup support at the Startup Centre.",
  alternates: canonical("/apply"),
};

// Apply chooser (structure proposal, docs/architecture/ia-proposal.md). Each
// application lives on its own site; this page only sends the reader there.
// Replaces the former generic /application form (redirected in next.config.ts).
const description = (world: "vti" | "startup") =>
  WORLDS_DIRECTORY.find((w) => w.world === world)?.description ?? "";

const CHOICES = [
  {
    num: "01",
    world: "vti" as const,
    title: "Vocational training (VTI)",
    desc: description("vti"),
    action: "Apply to VTI",
    href: siteUrl("vti", "/apply"),
  },
  {
    num: "02",
    world: "startup" as const,
    title: "Startup support (Startup Centre)",
    desc: description("startup"),
    action: "Apply to the Startup Centre",
    href: siteUrl("startup", "/apply"),
  },
];

export default function Apply() {
  return (
    <>
      <CorpHero
        crumbs={[{ label: "Nayokan", href: "/" }, { label: "Apply" }]}
        title={
          <>
            Where would you like <em>to apply?</em>
          </>
        }
        lede="Applications are made on the site of the part of Nayokan you are applying to. Choose one below."
      />

      <section className="contact-routes" aria-label="Where to apply">
        <div className="wrap">
          <div className="routes-grid routes-grid--2">
            {CHOICES.map((c) => (
              <a key={c.world} href={c.href} className="route-card" data-world-transition={c.world}>
                <span className="meta">Option {c.num}</span>
                <h2 className="route-card-title">{c.title}</h2>
                <p className="route-desc">{c.desc}</p>
                <span className="route-email">
                  {c.action} <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
          <p className="lead" style={{ marginTop: 32 }}>
            Not sure which is right for you?{" "}
            <a href="/contact" className="link-inline">
              Contact us <span className="arrow">→</span>
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
