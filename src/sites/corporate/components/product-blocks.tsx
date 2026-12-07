import type { ReactNode } from "react";
import { LoopVideo } from "@/ui/components/loop-video";
import { EnquiryForm, PRODUCT_ENQUIRY } from "@/sites/corporate/components/forms";
import { PRODUCTS, type ProductClip, type ProductPhoto } from "@/sites/corporate/products";

// Building blocks for the /products pages and the home "What we make" band.

export function ProductImg({
  photo,
  sizes = "(max-width: 899px) 100vw, 50vw",
  eager = false,
  className = "",
}: {
  photo: ProductPhoto;
  sizes?: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`prod-img ${className}`.trim()}
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

export function ProductClipFigure({ clip, tag, className = "" }: { clip: ProductClip; tag?: string; className?: string }) {
  return (
    <figure className={`prod-clip ${clip.width > clip.height ? "is-wide" : "is-tall"} ${className}`.trim()}>
      <LoopVideo {...clip} />
      {tag && <span className="prod-tag">{tag}</span>}
    </figure>
  );
}

/** Two product panels: the /products overview and, compact, the home page band. */
export function ProductPanels({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`prod-panels${compact ? " is-compact" : ""}`}>
      {PRODUCTS.map((p, i) => (
        <article className="prod-panel" key={p.slug}>
          <a href={`/products/${p.slug}`} className="prod-panel-media" aria-label={`${p.name}: ${p.kind}`}>
            <ProductImg photo={p.cover} sizes="(max-width: 899px) 100vw, 50vw" />
            <span className="prod-tag">
              {String(i + 1).padStart(2, "0")} · {p.kind}
            </span>
          </a>
          <div className="prod-panel-body">
            <h3 className="prod-panel-title">{p.name}</h3>
            <p className="prod-panel-desc">{p.summary}</p>
            <div className="prod-panel-links">
              <a href={`/products/${p.slug}`} className="link-inline">
                See {p.name} <span className="arrow">→</span>
              </a>
              {!compact && (
                <a href={`/products/${p.slug}#order`} className="link-inline">
                  Order or enquire <span className="arrow">→</span>
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Order band with the general enquiry form preset to product orders. */
export function ProductOrder({ title, lead, placeholder }: { title: ReactNode; lead: ReactNode; placeholder: string }) {
  return (
    <section className="prod-order" id="order">
      <div className="wrap">
        <div className="prod-order-grid">
          <div>
            <h2>{title}</h2>
            <p className="lead" style={{ marginTop: 24 }}>
              {lead}
            </p>
            <p className="prod-order-note">
              Prefer to talk first? Our contact details are on the <a href="/contact">Contact page</a>.
            </p>
          </div>
          <EnquiryForm defaultEnquiryType={PRODUCT_ENQUIRY} messagePlaceholder={placeholder} />
        </div>
      </div>
    </section>
  );
}
