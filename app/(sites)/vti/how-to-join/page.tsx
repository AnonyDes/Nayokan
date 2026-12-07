import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { getContentRepository } from "@/platform/content";
import { confirmedValue } from "@/platform/content/governance";
import { WORLDS_DIRECTORY } from "@/platform/content/worlds";
import type { Programme } from "@/platform/content/types";
import { EditorialHero } from "@/ui/components/editorial-hero";
import { SectionHeader } from "@/ui/components/section-header";
import { RichBlocks } from "@/ui/components/rich-blocks";
import { MetaRail } from "@/ui/components/meta-rail";
import { PublishingNote } from "@/ui/components/publishing-note";
import { CtaBand } from "@/ui/components/strips";
import { programmeStatus } from "@/ui/components/programme-card";
import {
  JOIN_STEPS,
  VTI_INTEREST_HREF,
  programmeFacts,
  programmeSection,
} from "@/sites/vti/lib/programme-sections";

export const metadata: Metadata = {
  title: "How to join",
  description:
    "How to join the Nayokan Vocational Training Institute: who each programme is for, the steps to apply, and what is confirmed so far about dates, fees and entry requirements.",
  alternates: canonical("/how-to-join"),
};

const VTI = WORLDS_DIRECTORY.find((w) => w.world === "vti");

// What the online application asks for (application form, step 1).
const YOU_NEED = ["Basic contact information", "A short written motivation", "About 8 minutes"];

const headingStyle = {
  fontFamily: "var(--font-heading)",
  fontWeight: 700,
  fontSize: "clamp(1.3rem, 2vw, 1.6rem)",
  letterSpacing: "-0.02em",
  lineHeight: 1.15,
  marginBottom: "var(--s-4)",
} as const;

/** Admissions facts not yet published for at least one programme, in reading order. */
function unpublished(programmes: Programme[]): string[] {
  const missing: string[] = [];
  const anyMissing = (has: (p: Programme) => boolean) => programmes.some((p) => !has(p));
  if (
    anyMissing(
      (p) =>
        programmeStatus(p).kind !== "waitlist" ||
        !!confirmedValue(p.provenance, "applicationDeadline", p.applicationDeadline),
    )
  ) {
    missing.push("start dates");
  }
  if (anyMissing((p) => !!confirmedValue(p.provenance, "duration", p.duration))) missing.push("duration");
  // Fees are not part of the programme record yet, so none is ever shown.
  missing.push("fees");
  if (anyMissing((p) => !!programmeSection(p, "requirements"))) missing.push("entry requirements");
  return missing;
}

function sentenceList(items: string[]): string {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

export default async function VtiHowToJoin() {
  const repo = await getContentRepository();
  const programmes = await repo.listProgrammes({ site: "vti" });
  const anyOpen = programmes.some((p) => p.applicationOpen && programmeStatus(p).open);
  const missing = unpublished(programmes);
  const missingText = sentenceList(missing);

  return (
    <>
      <EditorialHero
        crumbs={[{ label: "VTI", href: "/" }, { label: "How to join" }]}
        title={
          <>
            How to <em>join</em> the VTI.
          </>
        }
        lede="Who each programme is for, the steps from choosing a programme to hearing back, and what has been confirmed so far about dates and fees."
        slot="vti-hero"
        figure="Fig. — Launch of the VTI computer lab · Yaoundé"
      >
        <div className="ed-hero-actions">
          <a href="/apply" className="btn btn-primary">
            {anyOpen ? "Apply now" : "Register your interest"} <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </EditorialHero>

      <section className="section" id="join-eligibility">
        <div className="wrap">
          <SectionHeader
            num="§ 01 — Eligibility"
            title="Who the training is for."
            lead={VTI?.audience}
          />
          <div>
            {programmes.map((p, i) => {
              const audience = programmeSection(p, "audience");
              const requirements = programmeSection(p, "requirements");
              return (
                <section className="pdx-section" key={p.id} aria-labelledby={`join-p-${i}`}>
                  <span className="pdx-section-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <span className="meta">{p.type ?? "Programme"}</span>
                    <h3 id={`join-p-${i}`} style={{ ...headingStyle, marginTop: 8 }}>
                      {p.name}
                    </h3>
                    <RichBlocks blocks={audience ?? [{ type: "paragraph", text: p.summary }]} />
                    {requirements && (
                      <>
                        <h4 style={{ ...headingStyle, fontSize: "1.1rem", marginTop: "var(--s-5)" }}>Entry requirements</h4>
                        <RichBlocks blocks={requirements} />
                      </>
                    )}
                    <a href={`/programmes/${p.slug}`} className="link-inline">
                      Programme details<span className="sr-only">: {p.name}</span> <span className="arrow">→</span>
                    </a>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-bone" id="join-steps">
        <div className="wrap">
          <SectionHeader
            num="§ 02 — Steps"
            title="Steps to join."
            lead="Applications are made online. While a programme is not open, registering your interest is the first step."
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
        </div>
      </section>

      <section className="section" id="join-dates">
        <div className="wrap">
          <SectionHeader
            num="§ 03 — Dates and fees"
            title="Dates, duration and fees."
            lead="Each programme shows only what Nayokan has confirmed."
          />
          {programmes.map((p) => (
            <div key={p.id} style={{ marginBottom: "var(--s-6)" }}>
              <h3 style={headingStyle}>{p.name}</h3>
              <MetaRail items={programmeFacts(p)} />
            </div>
          ))}
          {missing.length > 0 && (
            <PublishingNote
              eyebrow="Published once confirmed"
              title={`${missingText.charAt(0).toUpperCase()}${missingText.slice(1)} will be published here once confirmed.`}
              actions={
                <a href={VTI_INTEREST_HREF} className="btn btn-primary">
                  Register your interest <span className="arrow">→</span>
                </a>
              }
            >
              <p>Register your interest and the VTI team will follow up when applications open.</p>
            </PublishingNote>
          )}
        </div>
      </section>

      <section className="section bg-bone" id="join-documents">
        <div className="wrap">
          <SectionHeader
            num="§ 04 — What to prepare"
            title="What to prepare."
            lead="The online application asks for the following. It is reviewed by a Nayokan programme lead, who replies in writing."
          />
          <ul className="pdx-next" aria-label="What you need to apply">
            {YOU_NEED.map((it) => (
              <li key={it} style={{ padding: "var(--s-5)", background: "var(--paper)" }}>
                <strong>{it}</strong>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: "var(--s-6)" }}>
            <PublishingNote eyebrow="Published once confirmed" title="Any documents you need to bring will be listed here once confirmed." />
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Ready to take <em>the next step?</em>
          </>
        }
        lede={
          anyOpen
            ? "Apply online, or contact the VTI team if you have a question first."
            : "Register your interest, or contact the VTI team if you have a question first."
        }
        primary={{ label: anyOpen ? "Apply" : "Register your interest", href: "/apply" }}
        secondary={{ label: "Contact the VTI team", href: "/contact" }}
      />
    </>
  );
}
