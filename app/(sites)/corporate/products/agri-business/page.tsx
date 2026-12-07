import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { WorldHero } from "@/ui/components/heroes";
import { SectionHeader } from "@/ui/components/section-header";
import { RelatedStrip } from "@/ui/components/strips";
import { ProductClipFigure, ProductImg, ProductOrder } from "@/sites/corporate/components/product-blocks";
import { agri } from "@/sites/corporate/products";

export const metadata: Metadata = {
  title: "Agri Business",
  description:
    "Nayokan Agri Business: Cameroonian foods cleaned, prepared and vacuum-packed. Leafy greens, beans and dry foods, leaf-wrapped specialities and prepared foods. Order or enquire.",
  alternates: canonical("/products/agri-business"),
};

const VTI_PROGRAMME = siteUrl("vti", "/programmes/agro-industrialization-export-systems-market-access");

export default function AgriBusiness() {
  return (
    <>
      <WorldHero
        crumbs={[
          { label: "Nayokan", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Agri Business" },
        ]}
        title={
          <>
            Local food,
            <br />
            <em>ready</em> for
            <br />
            market.
          </>
        }
        lede="Nayokan Agri Business cleans, prepares and vacuum-packs Cameroonian foods so they keep, travel and sell."
        actions={
          <>
            <a href="#range" className="btn btn-primary">
              See the products <span className="arrow">→</span>
            </a>
            <a href="#order" className="btn btn-ghost">
              Order or enquire
            </a>
          </>
        }
        figure={<ProductClipFigure clip={agri.hero} tag="Agri Business · Packing" className="prod-hero-clip" />}
      />

      {/* THE RANGE */}
      <section className="prod-range section" id="range">
        <div className="wrap">
          <SectionHeader
            title="The range."
            lead="Each product is sealed in a clear vacuum bag, so it keeps longer and the buyer can see exactly what is inside."
          />
          <div className="prod-range-grid">
            {agri.products.map((p) => (
              <article className="prod-range-card" key={p.name}>
                <figure className="prod-range-media">
                  <ProductImg photo={p.photo} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                </figure>
                <h3 className="prod-range-title">{p.name}</h3>
                <p className="prod-range-text">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section className="prod-why section bg-bone">
        <div className="wrap">
          <div className="prod-why-grid">
            <blockquote className="prod-why-quote">
              Processing alone is not enough. Food has to be packed, compliant and in front of buyers.
            </blockquote>
            <div className="prod-why-body">
              <p>
                Agri Business puts that idea to work: local produce is prepared and packed so that shops, kitchens and
                traders can buy it with confidence.
              </p>
              <p>
                The skills behind it, from processing and packaging to compliance and market access, are the subject of
                a VTI programme now in development.
              </p>
              <a href={VTI_PROGRAMME} className="link-inline">
                Agro-Industrialization, Export Systems &amp; Market Access <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProductOrder
        title={
          <>
            Order or
            <br />
            <em>enquire</em>.
          </>
        }
        lead="Tell us which products you are interested in, the quantities and where you are. The team will reply with availability and prices."
        placeholder="Which products, roughly what quantities, and where should they go?"
      />

      <RelatedStrip
        items={[
          { meta: "Product 01", label: "NAMACS brick centre", href: "/products/namacs" },
          { meta: "Training", label: "Vocational Training Institute", href: siteUrl("vti", "/") },
          { meta: "Products", label: "All products", href: "/products" },
        ]}
      />
    </>
  );
}
