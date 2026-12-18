"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import type { FormState } from "@/platform/forms/actions";
import { submitTrainingRegistration } from "@/platform/forms/actions";
import { trackEvent } from "@/platform/analytics";
import { Field } from "@/ui/components/form-field";
import { FormAttribution, HEARD_ABOUT_LABEL, HeardAboutSelect } from "@/ui/components/form-attribution";

const IDLE: FormState = { status: "idle" };

const PROFILES = [
  "I already process food crops",
  "I plan to start processing",
  "Farmer or cooperative member",
  "Student",
  "Other",
];

export function TrainingRegistrationForm() {
  const [state, action, pending] = useActionState(submitTrainingRegistration, IDLE);
  const tracked = useRef(false);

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
          <h2>Registration received.</h2>
          <p>
            Thank you. The Startup Centre team will contact you by phone to confirm your place.
            Keep your reference for any correspondence.
          </p>
          {state.reference && <div className="status-ref">REF · {state.reference}</div>}
          <div className="status-actions">
            <a href="/" className="btn btn-primary">
              Back to Startup Centre <span className="arrow">→</span>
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
        <span className="meta">Registration form</span>
        <h2 style={{ marginTop: 8 }}>Reserve your place.</h2>
        <p className="helper">It takes about two minutes. Fields marked * are required.</p>

        <div className="form-grid">
          <Field label="Full name" htmlFor="tr-name" required error={err("fullName")}>
            <input id="tr-name" type="text" autoComplete="name" required {...bind("fullName")} />
          </Field>
          <Field label="Phone / WhatsApp" htmlFor="tr-phone" required error={err("phone")}>
            <input id="tr-phone" type="tel" placeholder="+237 …" autoComplete="tel" required {...bind("phone")} />
          </Field>
          <Field label="Email" htmlFor="tr-email" optional error={err("email")}>
            <input id="tr-email" type="email" autoComplete="email" {...bind("email")} />
          </Field>
          <Field label="Town / city" htmlFor="tr-town" required error={err("town")}>
            <input id="tr-town" type="text" autoComplete="address-level2" required {...bind("town")} />
          </Field>
          <Field label="Business or organisation" htmlFor="tr-org" optional>
            <input id="tr-org" type="text" autoComplete="organization" {...bind("organisation")} />
          </Field>
          <Field label="Which best describes you?" htmlFor="tr-profile" required error={err("profile")}>
            <select id="tr-profile" required defaultValue="" {...bind("profile")}>
              <option value="">Select…</option>
              {PROFILES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </Field>
          <Field
            label="What do you process, or plan to process?"
            htmlFor="tr-products"
            optional
            className="full"
            hint="For example: dried vegetables, spices, flours."
          >
            <textarea id="tr-products" rows={3} {...bind("products")} />
          </Field>
          <Field label={HEARD_ABOUT_LABEL} htmlFor="tr-heard" optional>
            <HeardAboutSelect id="tr-heard" />
          </Field>
        </div>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="tr-website">Leave this field empty</label>
          <input id="tr-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="check-row">
          <input type="checkbox" id="tr-consent" name="consentContact" required />
          <label htmlFor="tr-consent">
            I agree that Nayokan may contact me about this training.
            <small>We use your details only to organise the training.</small>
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
          <span className="save-note">Your details go only to the Startup Centre team.</span>
          <button type="submit" className="btn btn-primary" disabled={pending} aria-disabled={pending}>
            {pending ? "Sending…" : "Register"} <span className="arrow">→</span>
          </button>
        </div>
      </form>
    </div>
  );
}
