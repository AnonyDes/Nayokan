import type { ReactNode } from "react";
import { getContentRepository } from "@/platform/content";
import { publicProgrammeStatus } from "@/platform/content/programme-status";
import { PublishingNote } from "@/ui/components/publishing-note";

// Next cohort dates for the Startup Centre. Only confirmed opening dates on a
// programme record are shown (programme-status.ts); nothing is estimated.
// Until a date is confirmed, a PublishingNote says so plainly.
export async function CohortDates({
  title = "Next cohort dates",
  emptyTitle = "Next cohort dates will be published here once confirmed.",
  emptyBody,
  actions,
}: {
  title?: string;
  emptyTitle?: string;
  emptyBody?: string;
  actions?: ReactNode;
}) {
  const repo = await getContentRepository();
  const programmes = await repo.listProgrammes({ site: "startup" });
  const dated = programmes
    .map((p) => ({ p, status: publicProgrammeStatus(p) }))
    .filter((x) => x.status.kind === "opening");

  if (dated.length === 0) {
    return (
      <PublishingNote eyebrow="Dates" title={emptyTitle} actions={actions}>
        {emptyBody && <p>{emptyBody}</p>}
      </PublishingNote>
    );
  }

  return (
    <div className="spec-grid" style={{ alignItems: "start" }}>
      <div className="spec-head">
        <h3>{title}</h3>
      </div>
      <div>
        {dated.map(({ p, status }) => (
          <div key={p.id} className="step-num-row">
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.14em",
                color: "var(--green-deep)",
              }}
            >
              {status.label}
            </span>
            <p style={{ color: "var(--ink)", fontSize: "0.98rem", lineHeight: 1.55 }}>{p.name}</p>
          </div>
        ))}
        {actions && <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>{actions}</div>}
      </div>
    </div>
  );
}
