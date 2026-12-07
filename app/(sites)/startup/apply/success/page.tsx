import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";

export const metadata: Metadata = {
  title: "Application received",
  description: "Your Startup Centre application has been logged.",
  alternates: canonical("/apply/success"),
  robots: { index: false },
};

const NEXT_STEPS = [
  { num: "01", title: "Keep your reference", desc: "Your application has been received. Note the reference number shown on this page and use it in any message to the Startup Centre." },
  { num: "02", title: "Panel review", desc: "The Startup Centre selection panel reviews applications against the published criteria." },
  { num: "03", title: "First-round decision", desc: "You'll receive a written first-round decision: a cohort offer, a hold with feedback, or a considered decline. Decision dates are published on the How to apply page once confirmed." },
];

export default async function ApplySuccess({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  return (
    <section className="success-state" style={{ paddingTop: 180 }}>
      <div className="wrap" style={{ maxWidth: 720 }}>
        <div className="success-glyph">✓</div>
        <h1 className="success-title">
          Application{" "}
          <em style={{ fontStyle: "italic", fontWeight: 500, color: "var(--green-deep)" }}>
            received.
          </em>
        </h1>
        <p className="success-lede">
          Thank you. Your submission has been logged with the Startup Centre selection panel. This
          is a demo — the application is validated but not yet persisted.
        </p>
        {ref && (
          <div className="success-ref">
            <span className="meta">Reference</span>
            <span>{ref}</span>
          </div>
        )}
        <div className="success-actions">
          <a href="/" className="btn btn-primary">
            Back to Startup Centre <span className="arrow">→</span>
          </a>
          <a href="/opportunities" className="btn btn-ghost">
            Browse other opportunities
          </a>
        </div>
        <div
          style={{
            marginTop: 80,
            paddingTop: 40,
            borderTop: "1px solid var(--line)",
            textAlign: "left",
          }}
        >
          <span className="meta">What happens next</span>
          {NEXT_STEPS.map((s, i) => (
            <div
              key={s.num}
              className="step-num-row"
              style={{
                borderBottom:
                  i === NEXT_STEPS.length - 1 ? "1px solid var(--line)" : undefined,
                marginTop: i === 0 ? 16 : 0,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  fontSize: "1.4rem",
                  color: "var(--green-deep)",
                  letterSpacing: "-0.03em",
                }}
              >
                {s.num}
              </span>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 600,
                    marginBottom: 4,
                    letterSpacing: "-0.015em",
                  }}
                >
                  {s.title}
                </div>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem", maxWidth: "52ch" }}>
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
