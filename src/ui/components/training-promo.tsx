import { siteUrl } from "@/platform/sites/registry";
import { QUALITY_CONTROL_TRAINING as T, registrationOpen } from "@/platform/content/trainings";

const c = T.copy.en;

// Home-page promo for the open Startup Centre training. Disappears once
// registration closes; pages that show it revalidate hourly.
export function TrainingPromo() {
  if (!registrationOpen(T)) return null;

  return (
    <section className="training-promo" aria-labelledby="training-promo-h">
      <div className="wrap">
        <a href={siteUrl("startup", T.path)} className="training-promo-card">
          <div className="training-promo-main">
            <span className="training-promo-kicker">
              <span className="training-promo-dot" aria-hidden="true" />
              Startup Centre · Registration open
            </span>
            <h2 id="training-promo-h">
              Production standardisation and <em>quality control.</em>
            </h2>
            <p>
              {c.tagline} A {c.level.toLowerCase()}-level training for food crop processors, with the{" "}
              {c.certification}.
            </p>
          </div>
          <dl className="training-promo-facts">
            <div>
              <dt>Dates</dt>
              <dd>{c.dates}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{T.location}</dd>
            </div>
            <div>
              <dt>Register by</dt>
              <dd>{c.deadline}</dd>
            </div>
          </dl>
          <span className="training-promo-cta">
            Register now <span className="arrow" aria-hidden="true">→</span>
          </span>
        </a>
      </div>
    </section>
  );
}
