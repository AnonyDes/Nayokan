import { HEARD_ABOUT_OPTIONS, type HeardAbout } from "@/platform/forms/attribution";

// English UI text. Its shape is the Dictionary type, so every other locale
// must define the same keys or the build fails.
export const en = {
  common: {
    optional: "optional",
    select: "Select…",
    reference: "REF",
    heardAbout: {
      label: "How did you hear about us?",
      options: Object.fromEntries(HEARD_ABOUT_OPTIONS.map((o) => [o, o])) as Record<HeardAbout, string>,
    },
  },

  trainingPage: {
    meta: {
      dates: "Dates",
      time: "Time",
      location: "Location",
      places: "Places",
      deadline: "Registration deadline",
    },
    registerBy: (date: string) => `Register by ${date}`,
    learnHeading: "What you will learn.",
    audienceHeading: "Who should enrol.",
    certificationHeading: "Certification.",
    certificationBody: (certification: string) => `Professional certification: the ${certification}.`,
    closedEyebrow: "Registration",
    closedBody: "Contact the Startup Centre to hear about the next session.",
    contactTitle: "Visit or contact us",
    contactCta: "Contact details",
    otherLanguage: "Version française",
  },

  trainingForm: {
    eyebrow: "Registration form",
    title: "Reserve your place.",
    helper: "It takes about two minutes. Fields marked * are required.",
    labels: {
      fullName: "Full name",
      phone: "Phone / WhatsApp",
      email: "Email",
      town: "Town / city",
      organisation: "Business or organisation",
      profile: "Which best describes you?",
      products: "What do you process, or plan to process?",
    },
    productsHint: "For example: dried vegetables, spices, flours.",
    profiles: {
      processor: "I already process food crops",
      planning: "I plan to start processing",
      farmer: "Farmer or cooperative member",
      student: "Student",
      other: "Other",
    },
    honeypot: "Leave this field empty",
    consent: "I agree that Nayokan may contact me about this training.",
    consentNote: "We use your details only to organise the training.",
    privacyNote: "Your details go only to the Startup Centre team.",
    submit: "Register",
    sending: "Sending…",
    successTitle: "Registration received.",
    successBody:
      "Thank you. The Startup Centre team will contact you by phone to confirm your place. Keep your reference for any correspondence.",
    successBack: "Back to Startup Centre",
    closed: "Registration for this training has closed.",
    failed: "We could not record your registration. Please try again, or call us to register.",
    errors: {
      fullName: "Your full name is required.",
      phone: "A phone or WhatsApp number is required.",
      email: "Enter a valid email, or leave it blank.",
      town: "Your town or city is required.",
      profile: "Choose the option closest to you.",
      consentContact: "Consent to contact is required.",
    },
  },
};

export type Dictionary = typeof en;
export type TrainingFormText = Dictionary["trainingForm"];
export type CommonText = Dictionary["common"];
