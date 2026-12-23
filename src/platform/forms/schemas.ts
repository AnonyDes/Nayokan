import { z } from "zod";
import { cleanCampaign, cleanHeardAbout, cleanSourcePage } from "./attribution";
import { en } from "@/platform/i18n/en";

// Public form schemas — shared by the stub actions now and the real
// server actions when the forms workstream lands. Keep field names stable.

// Attribution (W-05), on every public form. Hidden/optional and never a
// reason to reject a submission: bad or oversized values are cleaned or
// dropped (length-capped in ./attribution), not reported as field errors.
const attributionFields = {
  sourcePage: z.unknown().optional().transform(cleanSourcePage),
  campaign: z.unknown().optional().transform(cleanCampaign),
  heardAbout: z.unknown().optional().transform(cleanHeardAbout),
};

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Your name is required."),
  organization: z.string().trim().optional(),
  email: z.string().trim().email("A valid email is required."),
  enquiryType: z.string().trim().min(1, "Choose the closest match."),
  message: z.string().trim().min(1, "Tell us briefly what this is about."),
  ...attributionFields,
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

// HTML checkboxes submit "on" (or nothing); coerce before validation.
const checkbox = (msg: string) =>
  z.preprocess((v) => v === "on" || v === "true" || v === true, z.literal(true, { error: msg }));
const optionalCheckbox = z.preprocess(
  (v) => v === "on" || v === "true" || v === true,
  z.boolean(),
);

export const vcPartnerSchema = z.object({
  organization: z.string().trim().min(1, "Your organisation is required."),
  category: z.string().trim().min(1, "Choose a partnership category."),
  contactName: z.string().trim().optional(),
  role: z.string().trim().optional(),
  email: z.string().trim().email("A valid email is required.").or(z.literal("")),
  country: z.string().trim().optional(),
  message: z.string().trim().optional(),
  consent: checkbox("Consent is required to submit."),
  ...attributionFields,
});
export type VcPartnerInput = z.infer<typeof vcPartnerSchema>;

// Compact IR enquiry on /venture-capital (vc-enquiry-form in venture-capital.html).
export const vcEnquirySchema = z.object({
  organization: z.string().trim().min(1, "Your organisation is required."),
  category: z.string().trim().min(1, "Choose an enquiry type."),
  email: z.string().trim().email("A valid email is required."),
  message: z.string().trim().optional(),
  ...attributionFields,
});
export type VcEnquiryInput = z.infer<typeof vcEnquirySchema>;

export const bookingSchema = z.object({
  property: z.string().trim().min(1, "Choose a property."),
  guests: z.string().trim().min(1, "Choose the number of guests."),
  arrival: z.string().trim().min(1, "Choose an arrival date."),
  departure: z.string().trim().min(1, "Choose a departure date."),
  purpose: z.string().trim().optional(),
  email: z.string().trim().email("A valid email is required."),
  ...attributionFields,
});
export type BookingInput = z.infer<typeof bookingSchema>;

// Six-step programme application (corporate /application and VTI /apply).
export const applicationSchema = z.object({
  fullName: z.string().trim().min(1, "Your full name is required."),
  email: z.string().trim().email("A valid email is required."),
  phone: z.string().trim().optional(),
  cityRegion: z.string().trim().min(1, "Your city / region is required."),
  ageBand: z.string().trim().optional(),
  programme: z.string().trim().min(1, "Choose a primary programme."),
  cluster: z.string().trim().optional(),
  education: z.string().trim().optional(),
  occupation: z.string().trim().optional(),
  motivation: z.string().trim().min(1, "Tell us your motivation."),
  plans: z.string().trim().optional(),
  confirmAccurate: checkbox("Please confirm your information is accurate."),
  consentContact: checkbox("Consent to contact is required."),
  updatesOptIn: optionalCheckbox,
  featureOptIn: optionalCheckbox,
  ...attributionFields,
});
export type ApplicationInput = z.infer<typeof applicationSchema>;

// Startup Centre innovator application (startup-apply.html — six steps:
// Applicant / Institution / Innovation / Stage / Team & market / Consent).
export const startupApplicationSchema = z.object({
  // 01 · Applicant
  fullName: z.string().trim().min(1, "Your full name is required."),
  email: z.string().trim().email("A valid email is required."),
  phone: z.string().trim().optional(),
  role: z.string().trim().optional(),
  // 02 · Institution
  university: z.string().trim().optional(),
  department: z.string().trim().optional(),
  affiliation: z.string().trim().optional(),
  // 03 · Innovation
  ventureName: z.string().trim().min(1, "A working title for the innovation is required."),
  problem: z.string().trim().min(1, "Describe the problem you are solving."),
  solution: z.string().trim().min(1, "Describe your solution."),
  sector: z.string().trim().min(1, "Choose a sector."),
  source: z.string().trim().optional(),
  summary: z.string().trim().optional(),
  // 04 · Stage
  stage: z.string().trim().min(1, "Choose your current stage."),
  demand: z.string().trim().optional(),
  demandProof: z.string().trim().optional(),
  // 05 · Team & market
  teamSize: z.string().trim().optional(),
  region: z.string().trim().optional(),
  market: z.string().trim().optional(),
  links: z.string().trim().optional(),
  // 06 · Consent
  consentReview: checkbox("Please consent to panel review."),
  confirmAccurate: checkbox("Please confirm your information is accurate."),
  consentContact: checkbox("Consent to contact is required."),
  ...attributionFields,
});
export type StartupApplicationInput = z.infer<typeof startupApplicationSchema>;

// Short-training registration (Startup Centre /training/*). Stored in a Google Sheet.
const trainingErrors = en.trainingForm.errors;
export type TrainingProfile = keyof typeof en.trainingForm.profiles;
export const TRAINING_PROFILES = Object.keys(en.trainingForm.profiles) as [TrainingProfile, ...TrainingProfile[]];

export const trainingRegistrationSchema = z.object({
  fullName: z.string().trim().min(1, trainingErrors.fullName),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").length >= 9, trainingErrors.phone),
  email: z.string().trim().email(trainingErrors.email).or(z.literal("")).optional(),
  town: z.string().trim().min(1, trainingErrors.town),
  organisation: z.string().trim().max(200).optional(),
  profile: z.enum(TRAINING_PROFILES, trainingErrors.profile),
  products: z.string().trim().max(1000).optional(),
  consentContact: checkbox(trainingErrors.consentContact),
  // Honeypot: hidden from people, so anything here is a bot.
  website: z.string().optional(),
  ...attributionFields,
});
export type TrainingRegistrationInput = z.infer<typeof trainingRegistrationSchema>;
