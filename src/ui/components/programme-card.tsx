import type { Programme } from "@/platform/content/types";
import type { ImageSlotId } from "@/ui/media/image-briefs";
import { MediaSlot } from "@/ui/components/media-slot";
import { getNamedIllustrative } from "@/ui/media/image-briefs";
import { confirmedValue } from "@/platform/content/governance";
import { publicProgrammeStatus, type PublicProgrammeStatus } from "@/platform/content/programme-status";
import { siteUrl } from "@/platform/sites/registry";

// Programme image card used by every programme listing (corporate directory,
// VTI catalogue, related programmes). Shows only what the record states and
// Nayokan has confirmed; anything else is left out, never defaulted.

export const PROGRAMME_WORLD_LABEL: Record<Programme["world"], string> = {
  corporate: "Nayokan",
  vti: "VTI",
  startup: "Startup Centre",
  venture_capital: "Venture Capital",
  hospitality: "Hospitality",
};

export function programmeSlot(p: Programme): ImageSlotId {
  if (p.world === "startup") return "programme-startup";
  if (p.world === "venture_capital") return "programme-vc";
  if (p.world === "hospitality") return "programme-hospitality";
  return "programme-vti";
}

/** Public status: "Open", "Opening <date>" or "Waitlist" (platform/content/programme-status.ts). */
export function programmeStatus(p: Programme, now?: Date): PublicProgrammeStatus {
  return publicProgrammeStatus(p, now);
}

/**
 * Where a Waitlist programme's "Join the waitlist" link goes: the site's
 * existing interest/enquiry form. VTI: the interest form on the VTI home
 * (#apply); everything else: the corporate general enquiry form. Neither form
 * reads a programme from the URL, so the reader picks it in the form.
 */
export function programmeWaitlistHref(p: Programme): string {
  if (p.site === "vti") return siteUrl("vti", "/apply#form");
  return siteUrl("corporate", "/contact#form");
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function ProgrammeCard({
  programme: p,
  href,
  showWorld = false,
  waitlistHref,
}: {
  programme: Programme;
  href: string;
  showWorld?: boolean;
  /** Overrides the waitlist link, e.g. a same-site "/#apply" on the VTI host. */
  waitlistHref?: string;
}) {
  const status = programmeStatus(p);
  const deadline = confirmedValue(p.provenance, "applicationDeadline", p.applicationDeadline);
  const duration = confirmedValue(p.provenance, "duration", p.duration);
  const location = confirmedValue(p.provenance, "location", p.location);
  const card = (
    <a href={href} className="ed-card" style={status.kind === "waitlist" ? { flex: 1 } : undefined}>
      <MediaSlot slot={programmeSlot(p)} media={p.heroImage} illustrative={getNamedIllustrative(`programme-${p.slug}`, `Illustrative image for ${p.name}.`)} ratio="3:2" variant="compact" />
      <div className="ed-card-body">
        <div className="ed-card-head">
          <span>
            {p.code ? `${p.code} · ` : ""}
            {showWorld ? PROGRAMME_WORLD_LABEL[p.world] : p.type ?? "Programme"}
          </span>
          <span className={`ed-card-status${status.open ? "" : " is-upcoming"}`}>
            {status.open ? "● " : "○ "}
            {status.label}
          </span>
        </div>
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
        <div className="ed-card-foot">
          <span>{location ?? PROGRAMME_WORLD_LABEL[p.world]}</span>
          <span>
            {deadline ? `Deadline ${formatDate(deadline)}` : duration ?? <span className="go">Details →</span>}
          </span>
        </div>
      </div>
    </a>
  );
  if (status.kind !== "waitlist") return card;
  // A Waitlist card carries its own call to action. It sits under the card,
  // not inside it, because the card itself is already a link.
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {card}
      <a href={waitlistHref ?? programmeWaitlistHref(p)} className="link-inline" style={{ alignSelf: "flex-start" }}>
        Join the waitlist<span className="sr-only"> for {p.name}</span> <span className="arrow" aria-hidden="true">→</span>
      </a>
    </div>
  );
}
