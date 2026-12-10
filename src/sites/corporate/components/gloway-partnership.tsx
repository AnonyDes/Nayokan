import type { Partner, Programme } from "@/platform/content/types";
import { programmeHref } from "@/sites/corporate/programme-href";

// Featured partnership block on /partners. Wording follows the signed Nayokan ×
// Gloway MoU and gloway.trade. Deliberately omitted: supply-value figures,
// funding, fees and the FDA-preparation paragraph (see docs/content-gaps.md).

const PATHWAY = [
  { step: "Train", desc: "Complete the programme" },
  { step: "Incubate", desc: "Strengthen the product and business" },
  { step: "Qualify", desc: "Meet supplier requirements" },
  { step: "List", desc: "Eligible profiles can be considered for Gloway's supplier network" },
  { step: "Access", desc: "Requests for quotation and trade opportunities, when available" },
];

const COMPETENCIES = [
  "Agro-industrial processing",
  "Packaging, quality and compliance",
  "Trade economics",
  "Customs and transit",
  "Transport and logistics",
  "Market access",
];

export function GlowayPartnership({ partner, programme }: { partner: Partner; programme?: Programme }) {
  return (
    <div id="gloway" className="spec-grid" style={{ alignItems: "start", padding: "32px 0", borderTop: "1px solid var(--line)" }}>
      <div className="spec-head">
        <span>Featured partnership</span>
        <h3>{partner.relationship}</h3>
        <p>Nayokan Association is a Gloway Education Partner. The partnership is non-exclusive.</p>
      </div>
      <div>
        {partner.logo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={partner.logo.src} alt={partner.logo.alt} width={partner.logo.width} height={partner.logo.height} style={{ width: 220, height: "auto", marginBottom: 24 }} />
        )}
        <p style={{ fontSize: "1.02rem", lineHeight: 1.65, maxWidth: "62ch" }}>
          Gloway is building AI infrastructure for cross-border food sourcing, beginning with African supply for U.S.
          African and Caribbean food distributors. Together we are developing a professional certificate that connects
          local food processing to the standards, logistics and buyer requirements that decide whether a product
          reaches a market.
        </p>

        <h4 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.05rem", marginTop: 28 }}>
          Professional Certificate in Agro-Industrialization, Export Systems and Market Access
        </h4>
        <ul style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12, padding: 0, listStyle: "none" }}>
          {COMPETENCIES.map((c) => (
            <li key={c} className="reason-pill">{c}</li>
          ))}
        </ul>

        <ol style={{ display: "grid", gap: 0, marginTop: 28, padding: 0, listStyle: "none" }}>
          {PATHWAY.map((p, i) => (
            <li key={p.step} style={{ display: "grid", gridTemplateColumns: "48px 1fr", gap: 20, padding: "14px 0", borderTop: "1px solid var(--line)" }}>
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.2rem", color: "var(--green-deep)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <strong style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}>{p.step}</strong>
                <span style={{ color: "var(--muted)", fontSize: "0.92rem", display: "block" }}>{p.desc}</span>
              </span>
            </li>
          ))}
        </ol>

        <p className="partner-wall-note" style={{ marginTop: 20 }}>
          The programme is in development. Completing the training does not itself mean regulatory approval, Gloway
          supplier approval, a guaranteed export contract or access to a market. Opportunities depend on demand,
          quality, capacity, compliance and reliability.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
          {programme && (
            <a href={programmeHref(programme)} className="btn btn-accent">
              See the programme <span className="arrow">→</span>
            </a>
          )}
          {partner.website && (
            <a href={partner.website} className="btn" target="_blank" rel="noopener noreferrer">
              Visit gloway.trade <span className="arrow">↗</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
