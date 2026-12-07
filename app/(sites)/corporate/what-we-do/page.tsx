import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { MediaSlot } from "@/ui/components/media-slot";
import { WORLDS_DIRECTORY, worldHref, type WorldEntry } from "@/platform/content/worlds";
import type { ImageSlotId } from "@/ui/media/image-briefs";

export const metadata: Metadata = {
  title: "Our services",
  description:
    "Nayokan's four services: the Vocational Training Institute, the Startup Centre, Venture Capital and Hospitality. Who each is for, what you get, and how to apply or enquire.",
  alternates: canonical("/what-we-do"),
};

// Services overview (structure proposal, docs/architecture/ia-proposal.md;
// spec W-39): one block per service with who it is for, what you get, a link
// to the service and a link to its form or application.

// Main image per world, plus a documentary inset where genuine photography exists.
const WORLD_MEDIA: Record<WorldEntry["world"], { main: ImageSlotId; inset?: ImageSlotId }> = {
  vti: { main: "programme-vti", inset: "world-vti" },
  startup: { main: "world-startup" },
  venture_capital: { main: "world-vc" },
  hospitality: { main: "world-hospitality" },
};

// The form or application route for each service.
const FORM_ROUTE: Record<WorldEntry["world"], { label: string; href: string; crossSite: boolean }> = {
  vti: { label: "Apply to VTI", href: siteUrl("vti", "/apply"), crossSite: true },
  startup: { label: "Apply to the Startup Centre", href: siteUrl("startup", "/apply"), crossSite: true },
  venture_capital: { label: "Investor and partner enquiry", href: "/venture-capital#investors", crossSite: false },
  hospitality: { label: "Enquire about a stay", href: "/hospitality#enquire", crossSite: false },
};

export default function WhatWeDo() {
  return (
    <>
      {/* HERO */}
      <section className="wwd-hero">
        <div className="wwd-hero-inner">
          <div>
            <h1 className="ed-hero-title">
              Our <em>services.</em>
            </h1>
            <p className="ed-hero-lede">
              Learn a skill, get help with a business idea, or work with us to support people and
              businesses in Cameroon.
            </p>
          </div>
          <nav className="wwd-index" aria-label="The four services on this page">
            <span className="wwd-index-label">On this page</span>
            <ol>
              {WORLDS_DIRECTORY.map((w) => (
                <li key={w.world}>
                  <a href={`#${w.anchor}`}>
                    <span className="wwd-index-num">{w.num}</span>
                    <span className="wwd-index-name">{w.name}</span>
                    <span className="wwd-index-dest">{w.positioning}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {WORLDS_DIRECTORY.map((w, i) => (
        <WorldSection key={w.world} world={w} flip={i % 2 === 1} />
      ))}
    </>
  );
}

function WorldSection({ world: w, flip }: { world: WorldEntry; flip: boolean }) {
  const media = WORLD_MEDIA[w.world];
  const form = FORM_ROUTE[w.world];
  const titleId = `wwd-${w.anchor}-title`;
  return (
    <section id={w.anchor} className={`wwd-world wwd-world--${w.tone}${flip ? " is-flipped" : ""}`} aria-labelledby={titleId}>
      <div className="wrap wwd-world-grid">
        <div className="wwd-world-media reveal">
          <div className="wwd-world-frame">
            <MediaSlot slot={media.main} fill variant="compact" tone={w.tone === "green" ? "green" : "dark"} sizes="(max-width: 899px) 100vw, 55vw" />
            <span className="wwd-world-num" aria-hidden="true">
              {w.num}
            </span>
          </div>
          {media.inset && (
            <div className="wwd-world-inset">
              <MediaSlot slot={media.inset} ratio="4:3" variant="compact" caption sizes="(max-width: 899px) 60vw, 22vw" />
            </div>
          )}
        </div>

        <div className="wwd-world-body">
          <span className="wwd-world-eyebrow">
            {w.num} — {w.name}
          </span>
          <h2 id={titleId} className="wwd-world-title">
            {w.positioning}
          </h2>
          <p className="wwd-world-lede">{w.whatItIs}</p>

          <dl className="wwd-world-facts">
            <div>
              <dt>Who it is for</dt>
              <dd>{w.audience}</dd>
            </div>
          </dl>

          <div className="wwd-world-offers">
            <span className="wwd-world-offers-label">What you get</span>
            <ul>
              {w.offers.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>

          <div className="wwd-world-cta">
            <a
              href={worldHref(w)}
              className="btn btn-primary"
              data-world-transition={w.crossSite ? w.destination.site : undefined}
            >
              {w.cta}
              <span className="arrow" aria-hidden="true">
                {w.crossSite ? "↗" : "→"}
              </span>
            </a>
            <a
              href={form.href}
              className="btn btn-ghost"
              data-world-transition={form.crossSite ? w.destination.site : undefined}
            >
              {form.label}
              <span className="arrow" aria-hidden="true">
                {form.crossSite ? "↗" : "→"}
              </span>
            </a>
            <span className="wwd-world-dest">
              {w.crossSite ? `Opens the dedicated ${w.shortName} site · ${w.destination.label}` : `Continue on ${w.destination.label}`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
