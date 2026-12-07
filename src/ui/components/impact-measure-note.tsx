import type { ReactNode } from "react";
import { PublishingNote } from "@/ui/components/publishing-note";

// Shown in place of an impact figures grid when no figure in it is verified
// yet. Explains the publication rule; it never shows placeholder numbers or
// empty tiles. See platform/content/governance.ts.
export function ImpactMeasureNote({ children, onDark = false }: { children?: ReactNode; onDark?: boolean }) {
  return (
    <PublishingNote eyebrow="Impact reporting" title="How we measure impact" onDark={onDark}>
      <p>
        Impact figures are published here only once each has a definition, a reporting period, a
        source and a date.
      </p>
      {children}
    </PublishingNote>
  );
}
