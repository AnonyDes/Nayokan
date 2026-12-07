import type { Metadata } from "next";
import { canonical } from "@/platform/seo/site-metadata";
import { getContentRepository } from "@/platform/content";
import { SubHero } from "@/ui/components/heroes";
import { ContactDetails } from "@/ui/components/contact-details";
import { VtiFormSection } from "@/sites/vti/components/form-section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Nayokan Vocational Training Institute in Yaoundé, Cameroon: contact details and an enquiry form for programme and admissions questions.",
  alternates: canonical("/contact"),
};

// Contact (structure proposal): details first, then the enquiry form at #form.
export default async function VtiContact() {
  const repo = await getContentRepository();
  const [settings, programmes] = await Promise.all([
    repo.getSiteSettings("vti"),
    repo.listProgrammes({ site: "vti" }),
  ]);

  return (
    <>
      <SubHero
        title={
          <>
            Contact the <em>VTI</em>.
          </>
        }
        lede="Questions about a programme, admissions or the institute go to the VTI team."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <ContactDetails settings={settings} formHref="#form" />
        </div>
      </section>

      <VtiFormSection
        variant="contact"
        title={
          <>
            Send an <em>enquiry.</em>
          </>
        }
        lede="Choose the programme your question is about, or a general question, and the VTI team will reply by email."
        programmes={programmes.map((p) => p.name)}
        aside={
          <div>
            <span className="meta on-dark">Applying?</span>
            <a href="/how-to-join">See how to join</a>
          </div>
        }
      />
    </>
  );
}
