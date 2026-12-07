import type { SiteSettings } from "./types";
import { confirmedValue } from "./governance";

// Contact lines for the footer and the Contact page. A line appears only when
// its value exists and is confirmed (governance.ts); callers hide the whole
// block when the list is empty. Nothing is defaulted or tagged pending.

export type ContactField = "contactEmail" | "phone" | "whatsapp" | "address" | "admissionsHours";

export interface ContactLine {
  /** Unique per line: the field, plus an index when a field holds several values. */
  key: string;
  field: ContactField;
  label: string;
  value: string;
  /** mailto:, tel: or https://wa.me/ link; absent for address and hours. */
  href?: string;
  external?: boolean;
}

type ContactSettings = Pick<SiteSettings, ContactField | "provenance">;

const digits = (v: string) => v.replace(/\D/g, "");

function telHref(v: string): string | undefined {
  const d = digits(v);
  return d ? `tel:${v.trim().startsWith("+") ? "+" : ""}${d}` : undefined;
}

export function confirmedContactLines(settings: ContactSettings): ContactLine[] {
  const get = (field: ContactField) => confirmedValue(settings.provenance, field, settings[field]?.trim());
  const lines: ContactLine[] = [];

  const email = get("contactEmail");
  if (email) lines.push({ key: "contactEmail", field: "contactEmail", label: "Email", value: email, href: `mailto:${email}` });

  // Several numbers may be published in one value, separated by "/".
  const phones = (get("phone") ?? "").split("/").map((v) => v.trim()).filter(Boolean);
  phones.forEach((phone, i) =>
    lines.push({ key: i ? `phone-${i}` : "phone", field: "phone", label: "Phone", value: phone, href: telHref(phone) }),
  );

  const whatsapp = get("whatsapp");
  if (whatsapp) {
    const d = digits(whatsapp);
    lines.push({ key: "whatsapp", field: "whatsapp", label: "WhatsApp", value: whatsapp, href: d ? `https://wa.me/${d}` : undefined, external: !!d });
  }

  const address = get("address");
  if (address) lines.push({ key: "address", field: "address", label: "Address", value: address });

  const hours = get("admissionsHours");
  if (hours) lines.push({ key: "admissionsHours", field: "admissionsHours", label: "Admissions hours", value: hours });

  return lines;
}
