import type { SiteSettings } from "@/platform/content/types";
import { confirmedContactLines, type ContactLine } from "@/platform/content/contact";

// Contact details block for Contact pages and the contact strip on site home
// pages (structure proposal, docs/architecture/ia-proposal.md). Only confirmed
// values are listed (governance.ts). The city is always known; anything not yet
// confirmed is named plainly, never invented or tagged "tbc".

const CITY = "Yaoundé, Cameroon";

// Google Maps links and embed. The embed uses the keyless `output=embed`
// form, so no API key or billing is needed. It pins the confirmed street
// address, or the city while the address is unconfirmed.
function mapHref(place: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}

function mapEmbedSrc(place: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(place)}&output=embed`;
}

function ContactMap({ place }: { place: string }) {
  return (
    <figure className="contact-map">
      <iframe
        src={mapEmbedSrc(place)}
        title={`Map showing ${place}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <figcaption>
        <a href={mapHref(place)} target="_blank" rel="noopener noreferrer">
          Open in Google Maps ↗
        </a>
      </figcaption>
    </figure>
  );
}

function Line({ line }: { line: ContactLine }) {
  return (
    <div className="contact-details-row">
      <dt>{line.label}</dt>
      <dd>
        {line.href ? (
          <a href={line.href} {...(line.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {line.value}
          </a>
        ) : (
          line.value
        )}
        {line.field === "address" && (
          <>
            {" · "}
            <a href={mapHref(line.value)} target="_blank" rel="noopener noreferrer">
              View on map ↗
            </a>
          </>
        )}
      </dd>
    </div>
  );
}

/** Full block: every confirmed line, the location, and what is still to come. */
export function ContactDetails({
  settings,
  formHref = "#form",
  heading = "Contact details",
}: {
  settings: SiteSettings;
  formHref?: string;
  heading?: string;
}) {
  const lines = confirmedContactLines(settings);
  const address = lines.find((l) => l.field === "address");
  const hasAddress = !!address;
  const missing = (["contactEmail", "phone", "address", "admissionsHours"] as const).filter(
    (f) => !lines.some((l) => l.field === f),
  );
  const missingLabel: Record<(typeof missing)[number], string> = {
    contactEmail: "email",
    phone: "phone number",
    address: "street address",
    admissionsHours: "opening hours",
  };

  return (
    <section className="contact-details" aria-labelledby="contact-details-h">
      <h2 id="contact-details-h" className="contact-details-heading">
        {heading}
      </h2>
      <div className="contact-details-grid">
        <div>
          <dl className="contact-details-list">
            {!hasAddress && (
              <div className="contact-details-row">
                <dt>Location</dt>
                <dd>{CITY}</dd>
              </div>
            )}
            {lines.map((l) => (
              <Line key={l.key} line={l} />
            ))}
          </dl>
          {missing.length > 0 && (
            <p className="contact-details-note">
              Our {missing.map((f) => missingLabel[f]).join(", ").replace(/, ([^,]*)$/, " and $1")} will be listed
              here once confirmed. Until then, <a href={formHref}>send us a message</a> and the right team will reply.
            </p>
          )}
        </div>
        <ContactMap place={address?.value ?? CITY} />
      </div>
    </section>
  );
}

/** Compact strip for the foot of a site's home page: where we are and how to reach us. */
export function ContactStrip({
  settings,
  contactHref = "/contact",
  title = "Visit or contact us",
  ctaLabel = "Contact details",
}: {
  settings: SiteSettings;
  contactHref?: string;
  title?: string;
  ctaLabel?: string;
}) {
  const lines = confirmedContactLines(settings);
  const address = lines.find((l) => l.field === "address");
  const reach = lines.filter((l) => l.field === "contactEmail" || l.field === "phone" || l.field === "whatsapp");
  return (
    <section className="contact-strip" aria-label={title}>
      <div className="wrap contact-strip-inner">
        <div>
          <span className="contact-strip-eyebrow">{title}</span>
          <p className="contact-strip-place">{address?.value ?? CITY}</p>
        </div>
        {reach.length > 0 && (
          <ul className="contact-strip-lines">
            {reach.map((l) => (
              <li key={l.key}>
                <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {l.value}
                </a>
              </li>
            ))}
          </ul>
        )}
        <a href={contactHref} className="btn btn-primary">
          {ctaLabel} <span className="arrow">→</span>
        </a>
      </div>
    </section>
  );
}
