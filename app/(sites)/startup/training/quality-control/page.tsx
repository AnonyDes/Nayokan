import type { Metadata } from "next";
import { QualityControlTraining, qualityControlMetadata } from "@/sites/startup/components/quality-control-training";

export const metadata: Metadata = qualityControlMetadata("en");

// Re-render hourly so the form closes on its own after the deadline.
export const revalidate = 3600;

export default function Page() {
  return <QualityControlTraining locale="en" />;
}
