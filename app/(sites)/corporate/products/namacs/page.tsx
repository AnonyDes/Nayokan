import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { WorldHero } from "@/ui/components/heroes";
import { SectionHeader } from "@/ui/components/section-header";
import { RelatedStrip } from "@/ui/components/strips";
import { ProductClipFigure, ProductImg, ProductOrder } from "@/sites/corporate/components/product-blocks";
import { namacs } from "@/sites/corporate/products";

export const metadata: Metadata = {
  title: "NAMACS brick production centre",
  description:
    "NAMACS, Nayokan's brick production centre: compressed earth bricks made from local soil, screened, mixed, pressed and stacked on site. See how they are made and order bricks.",
  alternates: canonical("/products/namacs"),
};

const VTI_PROGRAMME = siteUrl("vti", "/programmes/local-manufacturing-sustainable-construction");

export default function Namacs() {
  const { steps, training, gallery } = namacs;
  // Second clips of each step, plus the site walk and the class, fill the "On site" wall.
  const moreClips = [namacs.siteClip, ...steps.flatMap((s) => s.clips.slice(1)), namacs.classClip];

  return (
    <>
      <WorldHero
        crumbs={[
          { label: "Nayokan", href: "/" },
          { label: "Products", href: "/products" },
          { label: "NAMACS" },
        ]}
        title={
          <>
            Bricks from
            <br />
            the <em>ground</em> up.
          </>
        }
        lede={
          <>
            NAMACS is Nayokan&rsquo;s brick production centre. It makes compressed earth bricks from local soil,
            screened, mixed, pressed and stacked on site, alongside the people learning the trade.
          </>
        }
        actions={
          <>
            <a href="#process" className="btn btn-primary">
              See how they&rsquo;re made <span className="arrow">→</span>
            </a>
            <a href="#order" className="btn btn-ghost">
              Order bricks
            </a>
          </>
        }
        figure={<ProductClipFigure clip={namacs.hero} tag="NAMACS · Production shed" className="prod-hero-clip" />}
      />

      {/* THE BRICK */}
      <section className="prod-brick section" id="brick">
        <div className="wrap">
          <SectionHeader
            title="The brick."
            lead="A compressed earth brick with two round cores, made from the red earth of the site, bound with cement and pressed to shape."
          />
          <div className="prod-brick-grid">
            <figure className="prod-brick-main">
              <ProductImg photo={namacs.brick} sizes="(max-width: 899px) 100vw, 40vw" />
            </figure>
            <div className="prod-brick-side">
              <figure className="prod-brick-views">
                <ProductImg photo={namacs.brickViews} sizes="(max-width: 899px) 100vw, 45vw" />
                <figcaption>{namacs.brickViews.caption}</figcaption>
              </figure>
              <dl className="prod-facts">
                <div>
                  <dt>Made from</dt>
                  <dd>Local earth and cement</dd>
                </div>
                <div>
                  <dt>Made by</dt>
                  <dd>Manual press, on site</dd>
                </div>
                <div>
                  <dt>Shape</dt>
                  <dd>Two round cores, square edges</dd>
                </div>
                <div>
                  <dt>Orders</dt>
                  <dd>By enquiry</dd>
                </div>
              </dl>
              <p className="prod-facts-note">Sizes, strength figures and prices are given with each quote.</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW A BRICK IS MADE */}
      <section className="prod-process section bg-bone" id="process">
        <div className="wrap">
          <SectionHeader
            title={
              <>
                How a brick
                <br />
                is made.
              </>
            }
            lead="Five steps, filmed at the centre. Every clip on this page is from the NAMACS site."
          />
          <ol className="prod-steps">
            {steps.map((s, i) => (
              <li className="prod-step" key={s.title}>
                <ProductClipFigure clip={s.clips[0]} tag={`Step ${String(i + 1).padStart(2, "0")}`} />
                <h3 className="prod-step-title">{s.title}</h3>
                <p className="prod-step-text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TRAINING */}
      <section className="prod-training section" id="training">
        <div className="wrap">
          <SectionHeader
            title={
              <>
                Where the trade
                <br />
                is <em>learned</em>.
              </>
            }
            lead="NAMACS is the principal structure for local manufacturing and construction at Nayokan. Trainees learn in the classroom on site, next to the presses."
          />
          <div className="prod-training-grid">
            <ProductClipFigure clip={training.clip} tag="Training room" className="prod-training-clip" />
            <figure className="prod-training-photo">
              <ProductImg photo={training.instructor} sizes="(max-width: 899px) 100vw, 30vw" />
            </figure>
            <figure className="prod-training-photo">
              <ProductImg photo={training.room} sizes="(max-width: 899px) 100vw, 30vw" />
            </figure>
            <div className="prod-training-cta">
              <p>Training is run by the Nayokan Vocational Training Institute.</p>
              <a href={VTI_PROGRAMME} className="link-inline">
                Local Manufacturing &amp; Sustainable Construction <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ON SITE */}
      <section className="prod-onsite section bg-bone" id="on-site">
        <div className="wrap">
          <SectionHeader title="On site." lead="The people, the presses and the stacks at the NAMACS centre." />
          <div className="prod-team">
            <ProductClipFigure clip={namacs.team} className="prod-team-clip" />
            <div className="prod-team-body">
              <span className="meta">The team</span>
              <p className="prod-team-text">Meet the NAMACS team at the production shed. This clip has sound.</p>
            </div>
          </div>
          <div className="prod-wall">
            {gallery.map((g, i) => (
              <div className="prod-wall-item" key={g.src}>
                <ProductImg photo={g} sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw" />
                {moreClips[i] && <ProductClipFigure clip={moreClips[i]} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductOrder
        title={
          <>
            Order <em>bricks</em>.
          </>
        }
        lead="Tell us what you are building, roughly how many bricks you need, and where. The team will reply with availability, a price and delivery or collection options."
        placeholder="What are you building, how many bricks do you need, and where is the site?"
      />

      <RelatedStrip
        items={[
          { meta: "Product 02", label: "Agri Business", href: "/products/agri-business" },
          { meta: "Training", label: "Vocational Training Institute", href: siteUrl("vti", "/") },
          { meta: "Products", label: "All products", href: "/products" },
        ]}
      />
    </>
  );
}
