import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { getContentRepository } from "@/platform/content";
import { QUALITY_CONTROL_TRAINING as T, registrationOpen } from "@/platform/content/trainings";
import { SubHero } from "@/ui/components/heroes";
import { MetaRail } from "@/ui/components/meta-rail";
import { PublishingNote } from "@/ui/components/publishing-note";
import { ContactStrip } from "@/ui/components/contact-details";
import { TrainingRegistrationForm } from "@/sites/startup/components/training-registration-form";

export const metadata: Metadata = {
  title: "Production Standardisation and Quality Control training",
  description: `Foundation training for food crop processors, ${T.dates}. Learn standardisation, quality control and traceability, with the ${T.certification}.`,
  alternates: canonical(T.path),
};

// Re-render hourly so the form closes on its own after the deadline.
export const revalidate = 3600;

const rowNum = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.75rem",
  letterSpacing: "0.14em",
  color: "var(--green-deep)",
} as const;

const bodyText = { color: "var(--ink)", fontSize: "1.05rem", lineHeight: 1.6, maxWidth: "60ch" } as const;

export default async function QualityControlTraining() {
  const settings = await (await getContentRepository()).getSiteSettings("startup");
  const open = registrationOpen(T);

  return (
    <>
      <SubHero
        title={
          <>
            Production standardisation and <em>quality control.</em>
          </>
        }
        lede={`${T.tagline} A ${T.level.toLowerCase()}-level training that prepares your agri-business for competitive local and export markets. Don't just produce food: produce quality that sells.`}
        actions={
          open && (
            <a href="#register" className="btn btn-primary">
              Register by {T.deadline} <span className="arrow" aria-hidden="true">→</span>
            </a>
          )
        }
      />

      <section className="section-tight">
        <div className="wrap">
          <MetaRail
            items={[
              { label: "Dates", value: T.dates },
              { label: "Time", value: T.time },
              { label: "Location", value: T.location },
              { label: "Places", value: T.places },
              { label: "Registration deadline", value: T.deadline },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="spec-grid" style={{ marginBottom: 64 }}>
            <div className="spec-head">
              <h2>What you will learn.</h2>
            </div>
            <div>
              {T.skills.map((s, i) => (
                <div key={s} className="step-num-row">
                  <span style={rowNum}>{String(i + 1).padStart(2, "0")}</span>
                  <p style={{ color: "var(--ink)", fontSize: "0.98rem", lineHeight: 1.55 }}>{s}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="spec-grid" style={{ marginBottom: 64 }}>
            <div className="spec-head">
              <h2>Who should enrol.</h2>
            </div>
            <p style={bodyText}>{T.audience}</p>
          </div>

          <div className="spec-grid">
            <div className="spec-head">
              <h2>Certification.</h2>
            </div>
            <p style={bodyText}>Professional certification: the {T.certification}.</p>
          </div>
        </div>
      </section>

      <section className="section bg-bone" id="register">
        <div className="wrap">
          {open ? (
            <TrainingRegistrationForm />
          ) : (
            <PublishingNote eyebrow="Registration" title="Registration for this training has closed.">
              <p>Contact the Startup Centre to hear about the next session.</p>
            </PublishingNote>
          )}
        </div>
      </section>

      <ContactStrip settings={settings} />
    </>
  );
}
