// Short trainings run by the Startup Centre. Facts come from the published
// flyer; registrations go to a Google Sheet (forms/actions.ts).

export interface Training {
  path: string;
  theme: string;
  tagline: string;
  level: string;
  certification: string;
  audience: string;
  skills: string[];
  location: string;
  dates: string;
  time: string;
  deadline: string;
  places: string;
  /** Registration closes at this instant (end of the deadline day, Cameroon time). */
  closesAt: string;
}

export const QUALITY_CONTROL_TRAINING: Training = {
  path: "/training/quality-control",
  theme: "Production Standardisation and Quality Control",
  tagline: "Turn food produce into market-ready products.",
  level: "Foundation",
  certification: "NAYOKAN/GLOWAY Foundation Level Attestation",
  audience:
    "People in, or interested in, the crop processing sector, especially vegetables (for the GLOWAY export market).",
  skills: [
    "Importance of standardisation",
    "Product specification",
    "Formulation and measurement control",
    "SOPs and process monitoring",
    "Batch identification and manufacturing records",
    "Quality verification",
    "Traceability, recall and scaling",
  ],
  location: "TKC descente collège ITIE",
  dates: "11–15 January 2027",
  time: "9:00 am – 3:00 pm",
  deadline: "7 January 2027",
  places: "30 trainees, first cohort",
  closesAt: "2027-01-08T00:00:00+01:00",
};

export function registrationOpen(training: Training, now: Date = new Date()): boolean {
  return now < new Date(training.closesAt);
}
