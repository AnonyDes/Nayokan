import type { Metadata } from "next";
import { localizedAlternates } from "@/platform/seo/site-metadata";
import { getContentRepository } from "@/platform/content";
import { QUALITY_CONTROL_TRAINING as T, registrationOpen } from "@/platform/content/trainings";
import { getDictionary, localePath, type Locale } from "@/platform/i18n";
import { SubHero } from "@/ui/components/heroes";
import { MetaRail } from "@/ui/components/meta-rail";
import { PublishingNote } from "@/ui/components/publishing-note";
import { ContactStrip } from "@/ui/components/contact-details";
import { TrainingRegistrationForm } from "./training-registration-form";

export function qualityControlMetadata(locale: Locale): Metadata {
  const c = T.copy[locale];
  return { title: c.metaTitle, description: c.metaDescription, alternates: localizedAlternates(T.path, locale) };
}

const rowNum = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.75rem",
  letterSpacing: "0.14em",
  color: "var(--green-deep)",
} as const;

const bodyText = { color: "var(--ink)", fontSize: "1.05rem", lineHeight: 1.6, maxWidth: "60ch" } as const;

export async function QualityControlTraining({ locale }: { locale: Locale }) {
  const settings = await (await getContentRepository()).getSiteSettings("startup");
  const open = registrationOpen(T);
  const c = T.copy[locale];
  const dict = getDictionary(locale);
  const t = dict.trainingPage;
  const other: Locale = locale === "en" ? "fr" : "en";

  return (
    <div lang={locale}>
      <SubHero
        title={
          <>
            {c.titleLead} <em>{c.titleEmphasis}</em>
          </>
        }
        lede={c.lede}
        actions={
          <>
            {open && (
              <a href="#register" className="btn btn-primary">
                {t.registerBy(c.deadline)} <span className="arrow" aria-hidden="true">→</span>
              </a>
            )}
            <a href={localePath(other, T.path)} hrefLang={other} lang={other} className="btn btn-ghost">
              {t.otherLanguage}
            </a>
          </>
        }
      />

      <section className="section-tight">
        <div className="wrap">
          <MetaRail
            items={[
              { label: t.meta.dates, value: c.dates },
              { label: t.meta.time, value: c.time },
              { label: t.meta.location, value: T.location },
              { label: t.meta.places, value: c.places },
              { label: t.meta.deadline, value: c.deadline },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="spec-grid" style={{ marginBottom: 64 }}>
            <div className="spec-head">
              <h2>{t.learnHeading}</h2>
            </div>
            <div>
              {c.skills.map((s, i) => (
                <div key={s} className="step-num-row">
                  <span style={rowNum}>{String(i + 1).padStart(2, "0")}</span>
                  <p style={{ color: "var(--ink)", fontSize: "0.98rem", lineHeight: 1.55 }}>{s}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="spec-grid" style={{ marginBottom: 64 }}>
            <div className="spec-head">
              <h2>{t.audienceHeading}</h2>
            </div>
            <p style={bodyText}>{c.audience}</p>
          </div>

          <div className="spec-grid">
            <div className="spec-head">
              <h2>{t.certificationHeading}</h2>
            </div>
            <p style={bodyText}>{t.certificationBody(c.certification)}</p>
          </div>
        </div>
      </section>

      <section className="section bg-bone" id="register">
        <div className="wrap">
          {open ? (
            <TrainingRegistrationForm locale={locale} t={dict.trainingForm} common={dict.common} />
          ) : (
            <PublishingNote eyebrow={t.closedEyebrow} title={dict.trainingForm.closed}>
              <p>{t.closedBody}</p>
            </PublishingNote>
          )}
        </div>
      </section>

      <ContactStrip settings={settings} title={t.contactTitle} ctaLabel={t.contactCta} />
    </div>
  );
}
