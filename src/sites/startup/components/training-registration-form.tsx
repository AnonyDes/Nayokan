"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import type { FormState } from "@/platform/forms/actions";
import { submitTrainingRegistration } from "@/platform/forms/actions";
import { trackEvent } from "@/platform/analytics";
import type { CommonText, Locale, TrainingFormText } from "@/platform/i18n";
import { Field } from "@/ui/components/form-field";
import { FormAttribution, HeardAboutSelect } from "@/ui/components/form-attribution";

const IDLE: FormState = { status: "idle" };

export function TrainingRegistrationForm({
  locale,
  t,
  common,
}: {
  locale: Locale;
  t: TrainingFormText;
  common: CommonText;
}) {
  const [state, action, pending] = useActionState(submitTrainingRegistration, IDLE);
  const tracked = useRef(false);
  const profiles = Object.keys(t.profiles) as (keyof TrainingFormText["profiles"])[];

  useEffect(() => {
    if (state.status === "success" && !tracked.current) {
      tracked.current = true;
      trackEvent("form_submit", { site: "startup", world: "startup", form: "training-registration" });
    }
  }, [state.status]);

  const err = (name: string) => (state.status === "error" ? state.fieldErrors[name] : undefined);
  const bind = (name: string) => ({ name, "aria-invalid": err(name) ? true : undefined });
  // Submitting through onSubmit skips React's automatic form reset, so a
  // failed submission keeps what the person typed.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };

  if (state.status === "success") {
    return (
      <div className="form-shell">
        <div className="status-block" role="status">
          <div className="status-mark ok">✓</div>
          <h2>{t.successTitle}</h2>
          <p>{t.successBody}</p>
          {state.reference && (
            <div className="status-ref">
              {common.reference} · {state.reference}
            </div>
          )}
          <div className="status-actions">
            <a href="/" className="btn btn-primary">
              {t.successBack} <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-shell">
      <form className="form-block" onSubmit={submit} noValidate>
        <FormAttribution />
        <input type="hidden" name="locale" value={locale} />
        <span className="meta">{t.eyebrow}</span>
        <h2 style={{ marginTop: 8 }}>{t.title}</h2>
        <p className="helper">{t.helper}</p>

        <div className="form-grid">
          <Field label={t.labels.fullName} htmlFor="tr-name" required error={err("fullName")}>
            <input id="tr-name" type="text" autoComplete="name" required {...bind("fullName")} />
          </Field>
          <Field label={t.labels.phone} htmlFor="tr-phone" required error={err("phone")}>
            <input id="tr-phone" type="tel" placeholder="+237 …" autoComplete="tel" required {...bind("phone")} />
          </Field>
          <Field label={t.labels.email} htmlFor="tr-email" optional optionalLabel={common.optional} error={err("email")}>
            <input id="tr-email" type="email" autoComplete="email" {...bind("email")} />
          </Field>
          <Field label={t.labels.town} htmlFor="tr-town" required error={err("town")}>
            <input id="tr-town" type="text" autoComplete="address-level2" required {...bind("town")} />
          </Field>
          <Field label={t.labels.organisation} htmlFor="tr-org" optional optionalLabel={common.optional}>
            <input id="tr-org" type="text" autoComplete="organization" {...bind("organisation")} />
          </Field>
          <Field label={t.labels.profile} htmlFor="tr-profile" required error={err("profile")}>
            <select id="tr-profile" required defaultValue="" {...bind("profile")}>
              <option value="">{common.select}</option>
              {profiles.map((p) => (
                <option key={p} value={p}>
                  {t.profiles[p]}
                </option>
              ))}
            </select>
          </Field>
          <Field
            label={t.labels.products}
            htmlFor="tr-products"
            optional
            optionalLabel={common.optional}
            className="full"
            hint={t.productsHint}
          >
            <textarea id="tr-products" rows={3} {...bind("products")} />
          </Field>
          <Field label={common.heardAbout.label} htmlFor="tr-heard" optional optionalLabel={common.optional}>
            <HeardAboutSelect id="tr-heard" text={common} />
          </Field>
        </div>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="tr-website">{t.honeypot}</label>
          <input id="tr-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="check-row">
          <input type="checkbox" id="tr-consent" name="consentContact" required />
          <label htmlFor="tr-consent">
            {t.consent}
            <small>{t.consentNote}</small>
          </label>
        </div>
        {err("consentContact") && (
          <span className="err-msg" role="alert">
            {err("consentContact")}
          </span>
        )}
        {state.status === "error" && state.message && (
          <p role="alert" style={{ marginTop: 16, color: "var(--muted)" }}>
            {state.message}
          </p>
        )}

        <div className="form-actions">
          <span className="save-note">{t.privacyNote}</span>
          <button type="submit" className="btn btn-primary" disabled={pending} aria-disabled={pending}>
            {pending ? t.sending : t.submit} <span className="arrow">→</span>
          </button>
        </div>
      </form>
    </div>
  );
}
