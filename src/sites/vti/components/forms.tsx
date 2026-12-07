"use client";

import { useActionState, useEffect, useRef } from "react";
import type { FormState } from "@/platform/forms/actions";
import { submitEnquiry } from "@/platform/forms/actions";
import { Field } from "@/ui/components/form-field";
import { FormAttribution, HEARD_ABOUT_LABEL, HeardAboutSelect } from "@/ui/components/form-attribution";
import { trackEvent } from "@/platform/analytics";

const IDLE: FormState = { status: "idle" };
const err = (s: FormState, n: string) => (s.status === "error" ? s.fieldErrors[n] : undefined);

// VTI enquiry form (ported from the vti.html #apply strip) — routes via the
// shared enquiry action; programme interest goes in enquiryType, motivation in
// message. Used twice on the site: the interest/waitlist form on /apply and the
// enquiry form on /contact (which adds a general-question option).
const GENERAL_ENQUIRY = "General question";

export function VtiEnquiryForm({
  programmes,
  variant = "interest",
}: {
  programmes: string[];
  /** "contact" adds a general-question choice and asks for a message rather than a motivation. */
  variant?: "interest" | "contact";
}) {
  const contact = variant === "contact";
  const [state, action, pending] = useActionState(submitEnquiry, IDLE);
  const tracked = useRef(false);
  useEffect(() => {
    if (state.status === "success" && !tracked.current) {
      tracked.current = true;
      trackEvent("form_submit", { site: "vti", world: "vti", form: "vti-enquiry" });
    }
  }, [state.status]);

  return (
    <form className="apply-form" action={action}>
      <FormAttribution />
      <Field label="Full name" htmlFor="fn" required error={err(state, "name")}>
        <input id="fn" name="name" type="text" placeholder="Your name" autoComplete="name" />
      </Field>
      <Field label="Email" htmlFor="fe" required error={err(state, "email")}>
        <input id="fe" name="email" type="email" placeholder="you@email.com" autoComplete="email" />
      </Field>
      <Field label={contact ? "What is it about?" : "Programme of interest"} htmlFor="fp" required error={err(state, "enquiryType")}>
        <select id="fp" name="enquiryType" defaultValue="">
          <option value="" disabled>
            {contact ? "Select a programme or topic" : "Select a programme"}
          </option>
          {programmes.map((p) => (
            <option key={p}>{p}</option>
          ))}
          {contact && <option>{GENERAL_ENQUIRY}</option>}
        </select>
      </Field>
      <Field label={contact ? "Your message" : "Motivation (short)"} htmlFor="fm" required error={err(state, "message")}>
        <input id="fm" name="message" type="text" placeholder={contact ? "How can the VTI team help?" : "Why VTI?"} />
      </Field>
      <Field label={HEARD_ABOUT_LABEL} htmlFor="fh" optional>
        <HeardAboutSelect id="fh" />
      </Field>
      <button type="submit" className="btn btn-accent" disabled={pending} aria-disabled={pending}>
        {pending ? "Sending…" : contact ? "Submit enquiry" : "Register interest"} {!pending && <span className="arrow">→</span>}
      </button>
      {state.status === "success" && (
        <p className="form-success" role="status" style={{ marginTop: 20, color: "var(--green-glow)", fontSize: "0.9rem" }}>
          {contact ? "✓ Enquiry received. A VTI programme lead will be in touch." : "✓ Interest registered. The VTI team will follow up when applications open."}
        </p>
      )}
      {state.status === "error" && !Object.keys(state.fieldErrors).length && (
        <p role="alert" style={{ marginTop: 16, color: "var(--muted-invert)" }}>
          {state.message ?? "Something went wrong — please try again."}
        </p>
      )}
    </form>
  );
}
