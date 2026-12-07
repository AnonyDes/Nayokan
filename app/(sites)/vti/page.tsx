import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { siteUrl } from "@/platform/sites/registry";
import { getContentRepository } from "@/platform/content";
import { WorldHero } from "@/ui/components/heroes";
import { SectionHeader } from "@/ui/components/section-header";
import { ProgrammeCard, programmeStatus } from "@/ui/components/programme-card";
import { ContactStrip } from "@/ui/components/contact-details";
import { JOIN_STEPS, VTI_INTEREST_HREF } from "@/sites/vti/lib/programme-sections";

export const metadata: Metadata = {
  title: "Vocational Training Institute",
  description:
    "Nayokan Vocational Training Institute in Yaoundé, Cameroon: practical skills training, the programmes open or opening, and how to join.",
  alternates: canonical("/"),
};

// Overview (structure proposal, docs/architecture/ia-proposal.md):
// 1. Hero · 2. Programmes with status and dates · 3. How to join, in short ·
// 4. Location and facilities · 5. Contact strip.
// The interest form lives on /apply; clusters and the approach live on /about.
export default async function VtiHome() {
  const repo = await getContentRepository();
  const [programmes, clusters, settings] = await Promise.all([
    repo.listProgrammes({ site: "vti" }),
    repo.listClusters(),
    repo.getSiteSettings("vti"),
  ]);

  const statuses = programmes.map((p) => programmeStatus(p));
  const openCount = statuses.filter((s) => s.open).length;
  const openingCount = statuses.filter((s) => s.kind === "opening").length;
  // Hero stat: open programmes first, then confirmed upcoming openings, else the waitlist.
  const intakeStat =
    openCount > 0
      ? { label: "Open now", count: openCount }
      : openingCount > 0
        ? { label: "Opening", count: openingCount }
        : { label: "Waitlist", count: statuses.filter((s) => s.kind === "waitlist").length };

  return (
    <>
      <WorldHero
        crumbs={[
          { label: "Nayokan", href: siteUrl("corporate", "/") },
          { label: "Vocational Training Institute" },
        ]}
        title={
          <>
            Learn <em>practical skills</em> for work and business.
          </>
        }
        lede={
          openCount > 0
            ? "Explore hands-on training at Nayokan’s Vocational Training Institute and see which programmes are open."
            : "Explore hands-on training at Nayokan’s Vocational Training Institute. Applications are closed. You can register your interest now."
        }
        actions={
          <>
            <a href="#programmes" className="btn btn-primary">
              View training programmes <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a href="/how-to-join" className="btn btn-ghost">
              How to join
            </a>
          </>
        }
        figure={
          <>
            <figure className="world-hero-figure">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/photos/nayokan-06.jpg" alt="Nayokan leadership and staff at the launch of the VTI computer lab, Yaoundé." />
              <figcaption>
                Launch of the VTI computer lab · Yaoundé
              </figcaption>
            </figure>
            <div className="world-hero-stats">
              <div className="world-hero-stat">
                <span className="meta">Programmes</span>
                <div className="num">{String(programmes.length).padStart(2, "0")}</div>
              </div>
              <div className="world-hero-stat">
                <span className="meta">{intakeStat.label}</span>
                <div className="num">{String(intakeStat.count).padStart(2, "0")}</div>
              </div>
              <div className="world-hero-stat">
                <span className="meta">Clusters</span>
                <div className="num">{String(clusters.length).padStart(2, "0")}</div>
              </div>
            </div>
          </>
        }
      />

      <section className="section bg-bone" id="programmes">
        <div className="wrap">
          <SectionHeader
            num="§ 01 — Programmes"
            title="Training programmes."
            lead="Choose a programme to see what it covers and whether you can apply."
          />
          <div className="vti-prog-cards">
            {programmes.map((p) => (
              <ProgrammeCard key={p.id} programme={p} href={`/programmes/${p.slug}`} waitlistHref={VTI_INTEREST_HREF} />
            ))}
          </div>
          <div className="prog-footer">
            <a href="/programmes" className="link-inline">
              Programme details <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="how-to-join">
        <div className="wrap">
          <SectionHeader
            num="§ 02 — How to join"
            title="How to join."
            lead="Four steps from choosing a programme to hearing back from the VTI team."
          />
          <div className="stage-rail stage-rail--4">
            {JOIN_STEPS.map((s) => (
              <div className="rail-step" key={s.num}>
                <span className="rs-num">STEP {s.num}</span>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
                <span className="rs-tag">{s.tag}</span>
              </div>
            ))}
          </div>
          <div className="prog-footer">
            <a href="/how-to-join" className="link-inline">
              Eligibility, dates and fees <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section bg-bone" id="location" aria-labelledby="vti-location-h">
        <div className="wrap">
          <header className="section-header">
            <div>
              <h2 id="vti-location-h">Where we train.</h2>
            </div>
            <p className="lead">
              The Nayokan Vocational Training Institute is in Yaoundé, Cameroon, where it launched its computer
              lab.
            </p>
          </header>
        </div>
        <div className="vti-strip">
          <div className="vti-strip-inner">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/photos/nayokan-08.jpg" alt="Trainees in a session at the Nayokan VTI computer lab, Yaoundé." />
              <figcaption>001 · Computer lab session</figcaption>
            </figure>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/photos/nayokan-01.jpg" alt="Trainees at their workstations with Nayokan staff at the front of the room." />
              <figcaption>002 · At the workstations</figcaption>
            </figure>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/photos/nayokan-05.jpg" alt="Nayokan leadership and staff in the VTI computer lab." />
              <figcaption>003 · Nayokan leadership at the lab</figcaption>
            </figure>
          </div>
        </div>
        <div className="wrap">
          <div className="prog-footer">
            <a href="/about#location" className="link-inline">
              Location and facilities <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      <ContactStrip settings={settings} />
    </>
  );
}
