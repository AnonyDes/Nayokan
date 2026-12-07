// The six steps of the innovator application (forms.tsx) and what each asks
// for. Shared so /how-to-apply ("What to prepare") always matches the form.

export const APPLICATION_STEPS = [
  {
    title: "Applicant",
    prepare: "Your name, email, phone or WhatsApp number, and your role: founder, researcher or team member.",
  },
  {
    title: "Institution",
    prepare:
      "Optional. Your higher institute or other institution, department or lab, and any IP or supervisor considerations. Independent innovators are welcome.",
  },
  {
    title: "Innovation",
    prepare:
      "A plain working title, the problem you are solving and who has it, your solution and what makes it different, your sector and where the innovation comes from.",
  },
  {
    title: "Stage",
    prepare:
      "Where you are today on the commercialization journey, and any evidence of demand: pilots, letters of intent, first customers or revenue.",
  },
  {
    title: "Team & market",
    prepare:
      "Your team size, where you operate, your target market (who buys, at what price, how often) and, optionally, links to a deck, video or documents.",
  },
  {
    title: "Consent",
    prepare:
      "Agreement that the selection panel may review your submission and contact you, and confirmation that the information is accurate.",
  },
] as const;
