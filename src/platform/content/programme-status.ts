import type { Programme } from "./types";
import { confirmedValue } from "./governance";

// Public programme status. Every listing shows one of three states:
//   Open            applications are open (status open / closing_soon)
//   Opening <date>  a confirmed future opening date is on the record
//   Waitlist        no confirmed date: readers join the waitlist through the
//                   site's existing interest/enquiry form
// Dates are only ever taken from the record (opensOn) and only once Nayokan
// has confirmed them; nothing is estimated.

export type PublicProgrammeStatus =
  | { kind: "open"; label: string; open: true }
  | { kind: "opening"; label: string; open: false; opensOn: string }
  | { kind: "waitlist"; label: string; open: false };

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})/;

/** "12 January 2027" for an ISO date (calendar day, no timezone shift); undefined if not a valid date. */
export function formatOpeningDate(iso: string): string | undefined {
  const m = ISO_DATE.exec(iso);
  if (!m) return undefined;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (Number.isNaN(d.getTime()) || d.getUTCDate() !== Number(m[3])) return undefined;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** True when the ISO date's calendar day is today or later (UTC). */
function notYetPassed(iso: string, now: Date): boolean {
  const day = ISO_DATE.exec(iso)?.slice(1, 4).join("-");
  return !!day && day >= now.toISOString().slice(0, 10);
}

export function publicProgrammeStatus(
  p: Pick<Programme, "status" | "opensOn" | "provenance">,
  now: Date = new Date(),
): PublicProgrammeStatus {
  if (p.status === "open" || p.status === "closing_soon") return { kind: "open", label: "Open", open: true };
  const opensOn = confirmedValue(p.provenance, "opensOn", p.opensOn);
  const formatted = opensOn ? formatOpeningDate(opensOn) : undefined;
  if (opensOn && formatted && notYetPassed(opensOn, now)) {
    return { kind: "opening", label: `Opening ${formatted}`, open: false, opensOn };
  }
  return { kind: "waitlist", label: "Waitlist", open: false };
}
