import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { SubHero } from "@/ui/components/heroes";
import { RelatedStrip } from "@/ui/components/strips";
import { ProductPanels } from "@/sites/corporate/components/product-blocks";

export const metadata: Metadata = {
  title: "Products",
  description:
    "What Nayokan makes: compressed earth bricks from the NAMACS brick production centre, and processed, packed Cameroonian foods from Nayokan Agri Business.",
  alternates: canonical("/products"),
};

export default function Products() {
  return (
    <>
      <SubHero
        crumbs={[{ label: "Nayokan", href: "/" }, { label: "Products" }]}
        title={
          <>
            What we <em>make</em>.
          </>
        }
        lede="Nayokan trains people and backs enterprises, and it also produces. Two product lines show that work: bricks pressed at the NAMACS centre, and foods prepared and packed by Agri Business."
        actions={
          <>
            <a href="/products/namacs" className="btn btn-primary">
              NAMACS bricks <span className="arrow">→</span>
            </a>
            <a href="/products/agri-business" className="btn btn-ghost">
              Agri Business
            </a>
          </>
        }
      />

      <section className="prod-overview">
        <div className="wrap">
          <ProductPanels />
        </div>
      </section>

      <RelatedStrip
        items={[
          { meta: "Training", label: "Vocational Training Institute", href: siteUrl("vti", "/") },
          { meta: "Services", label: "All services", href: "/what-we-do" },
          { meta: "Get in touch", label: "Contact", href: "/contact" },
        ]}
      />
    </>
  );
}
