import { SectionHeader } from "@/ui/components/section-header";
import { MILESTONES, MILESTONE_COUNT_WORD, PATHWAY_HREF } from "./pathway";

// Short summary of the pathway for pages other than /programme. Same list,
// same count; the full version lives at /programme#pathway.
export function PathwaySummary() {
  return (
    <section className="pipeline" id="pathway-summary" aria-labelledby="pathway-summary-h">
      <div className="wrap">
        <div className="pipeline-header">
          <SectionHeader
            title={
              <span id="pathway-summary-h">
                From idea to
                <br />
                venture: {MILESTONE_COUNT_WORD} milestones.
              </span>
            }
            lead="Every venture the Startup Centre supports moves through one pathway, one milestone a month. Some ventures enter with an idea; others already have a validated concept ready to commercialize."
          />
        </div>
        <ol className="pipeline-track pipeline-track--six">
          {MILESTONES.map((m, i) => (
            <li className="pipeline-stage" key={m.num}>
              <span className="pnum">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="pipeline-stage-title">{m.lead}</h3>
              <p>{m.summary}</p>
              <span className="ptag">{m.track}</span>
              <span className="pipeline-arrow" aria-hidden="true">→</span>
            </li>
          ))}
        </ol>
        <div style={{ textAlign: "right", marginTop: 32 }}>
          <a href={PATHWAY_HREF} className="link-inline">
            The full pathway <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
