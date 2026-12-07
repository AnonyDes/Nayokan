import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { getContentRepository } from "@/platform/content";
import type { Programme } from "@/platform/content/types";
import { ApplicationForm, type ProgrammeOption } from "@/ui/components/application-form";
import { SubHero } from "@/ui/components/heroes";
import { programmeStatus } from "@/ui/components/programme-card";
import { VtiFormSection } from "@/sites/vti/components/form-section";

export const metadata: Metadata = {
  title: "Apply",
  description:
    "Apply to a Nayokan VTI programme when its intake is open, or register your interest and join the waitlist.",
  alternates: canonical("/apply"),
};

// Apply (structure proposal): the application form when a programme is open;
// otherwise "Not currently open" with the interest/waitlist form at #form.
// This is the site's only interest form (the Contact page has the enquiry form).
function InterestSection({ programmes }: { programmes: Programme[] }) {
  return (
    <VtiFormSection
      variant="interest"
      title={
        <>
          Register your <em>interest.</em>
        </>
      }
      lede="Choose a programme and leave your contact details so the VTI team can follow up when applications open."
      programmes={programmes.map((p) => p.name)}
      aside={
        <>
          <div>
            <span className="meta on-dark">Questions</span>
            <a href="/contact">Contact the VTI team</a>
          </div>
          <div>
            <span className="meta on-dark">Location</span>
            <span>Yaoundé · Cameroon</span>
          </div>
        </>
      }
    />
  );
}

export default async function VtiApply({
  searchParams,
}: {
  searchParams: Promise<{ programme?: string }>;
}) {
  const { programme } = await searchParams;
  const repo = await getContentRepository();
  const programmes = await repo.listProgrammes({ site: "vti" });

  // Only programmes that are genuinely accepting applications are offered.
  // Option values are slugs: the submit action resolves them to a record.
  const open = programmes.filter((p) => p.applicationOpen && programmeStatus(p).open);
  const waitlisted = programmes.filter((p) => !open.includes(p));

  if (open.length === 0) {
    return (
      <>
        <SubHero
          title={
            <>
              Applications are <em>not currently open</em>.
            </>
          }
          lede="Register your interest below and the VTI team will follow up when applications open."
          actions={
            <>
              <a href="#form" className="btn btn-primary">
                Register interest <span className="arrow" aria-hidden="true">→</span>
              </a>
              <a href="/how-to-join" className="btn btn-ghost">
                How to join
              </a>
            </>
          }
        />
        <section className="section">
          <div className="wrap">
            <ul className="pdx-next">
              {programmes.map((p) => (
                <li key={p.id}>
                  <a href={`/programmes/${p.slug}`}>
                    <span className="meta">{programmeStatus(p).label}</span>
                    <strong>{p.name}</strong>
                    <span>{p.type ?? "Programme"}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <InterestSection programmes={programmes} />
      </>
    );
  }

  const options: ProgrammeOption[] = open.map((p) => ({
    value: p.slug,
    label: p.name,
    meta: `${programmeStatus(p).label}${p.type ? ` · ${p.type}` : ""}`,
  }));
  const selected = open.find((p) => p.slug === programme) ?? open[0];

  return (
    <>
      <ApplicationForm
        site="vti"
        world="vti"
        successHref="/apply/success"
        homeLabel="VTI"
        programmesHref="/programmes"
        programmeOptions={options}
        defaultProgramme={selected.slug}
      />
      {/* Programmes not yet open keep their waitlist on this page. */}
      {waitlisted.length > 0 && <InterestSection programmes={waitlisted} />}
    </>
  );
}
