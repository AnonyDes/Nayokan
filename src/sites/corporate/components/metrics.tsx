import type { PublicMetric } from "@/platform/content/types";
import { CountUp } from "@/ui/components/count-up";

// Impact metric rendering — governance rule: value is null unless verified.
// Only verified figures are drawn (count-up, with their reporting period).
// Unverified measures are not shown as empty tiles: when a group has no
// verified figure, the page shows ImpactMeasureNote instead.

export type PublishedMetric = PublicMetric & { value: number };

export function isPublished(metric: PublicMetric): metric is PublishedMetric {
  return metric.verified && metric.value !== null;
}

export function publishedMetrics(metrics: PublicMetric[]): PublishedMetric[] {
  return metrics.filter(isPublished);
}

export function ImpactCell({ metric, index }: { metric: PublishedMetric; index: number }) {
  return (
    <div className="impact-cell">
      <span className="meta">
        {String(index + 1).padStart(2, "0")} · {metric.label}
      </span>
      <CountUp value={metric.value} className="impact-num" />
      {metric.reportingPeriod && <span className="impact-plus">{metric.reportingPeriod}</span>}
      {metric.description && <p className="impact-desc">{metric.description}</p>}
    </div>
  );
}

export function BigMetric({ metric, index, sub }: { metric: PublishedMetric; index: number; sub?: string }) {
  return (
    <div className="big-metric">
      <div>
        <span className="meta">
          {String(index + 1).padStart(2, "0")} · {sub ?? metric.label}
        </span>
      </div>
      <CountUp value={metric.value} className="num-huge" />
      <div className="num-plus">
        {metric.label}
        {metric.reportingPeriod && ` · ${metric.reportingPeriod}`}
      </div>
      {metric.sourceLabel && <h4>{metric.sourceLabel}</h4>}
      {metric.description && <p>{metric.description}</p>}
    </div>
  );
}
