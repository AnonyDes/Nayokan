import type { ReactNode } from "react";
import { VtiEnquiryForm } from "@/sites/vti/components/forms";

// The dark form band from the original VTI home (vti.html #apply): heading and
// lede on the left, the enquiry form on the right. Anchored at #form so links
// such as "/apply#form" and the contact details' "send us a message" land on it.
export function VtiFormSection({
  title,
  lede,
  programmes,
  variant,
  aside,
}: {
  title: ReactNode;
  lede: ReactNode;
  programmes: string[];
  variant: "interest" | "contact";
  aside?: ReactNode;
}) {
  return (
    <section className="apply" id="form" aria-labelledby="vti-form-h">
      <div className="wrap">
        <div className="apply-grid">
          <div>
            <h2 id="vti-form-h" className="on-dark" style={{ marginTop: 16 }}>
              {title}
            </h2>
            <p className="lead on-dark" style={{ color: "var(--muted-invert)", marginTop: 24, maxWidth: "44ch" }}>
              {lede}
            </p>
            {aside && (
              <div style={{ marginTop: 32 }} className="cta-contact">
                {aside}
              </div>
            )}
          </div>
          <VtiEnquiryForm programmes={programmes} variant={variant} />
        </div>
      </div>
    </section>
  );
}
