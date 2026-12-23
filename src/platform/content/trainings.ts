import type { Locale } from "@/platform/i18n";

// Short trainings run by the Startup Centre. Facts come from the published
// English and French flyers; registrations go to a Google Sheet (forms/actions.ts).

export interface TrainingCopy {
  theme: string;
  titleLead: string;
  titleEmphasis: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  lede: string;
  level: string;
  certification: string;
  audience: string;
  skills: string[];
  dates: string;
  time: string;
  deadline: string;
  places: string;
}

export interface Training {
  path: string;
  location: string;
  /** Registration closes at this instant (end of the deadline day, Cameroon time). */
  closesAt: string;
  copy: Record<Locale, TrainingCopy>;
}

const nb = " ";

export const QUALITY_CONTROL_TRAINING: Training = {
  path: "/training/quality-control",
  location: "TKC descente collège ITIE",
  closesAt: "2027-01-08T00:00:00+01:00",
  copy: {
    en: {
      theme: "Production Standardisation and Quality Control",
      titleLead: "Production standardisation and",
      titleEmphasis: "quality control.",
      metaTitle: "Production Standardisation and Quality Control training",
      metaDescription:
        "Foundation training for food crop processors, 11–15 January 2027. Learn standardisation, quality control and traceability, with the NAYOKAN/GLOWAY Foundation Level Attestation.",
      tagline: "Turn food produce into market-ready products.",
      lede: "Turn food produce into market-ready products. A foundation-level training that prepares your agri-business for competitive local and export markets. Don't just produce food: produce quality that sells.",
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
      dates: "11–15 January 2027",
      time: "9:00 am – 3:00 pm",
      deadline: "7 January 2027",
      places: "30 trainees, first cohort",
    },
    fr: {
      theme: "Normalisation de la production alimentaire et contrôle qualité",
      titleLead: "Normalisation de la production alimentaire et",
      titleEmphasis: "contrôle qualité.",
      metaTitle: "Formation en normalisation de la production alimentaire et contrôle qualité",
      metaDescription:
        "Formation de niveau fondation pour la transformation agricole, du 11 au 15 janvier 2027. Normalisation, contrôle qualité et traçabilité, avec l'attestation fondamentale NAYOKAN/GLOWAY.",
      tagline: `Transformer des produits agricoles bruts en produits marchands${nb}!`,
      lede: `Transformer des produits agricoles bruts en produits marchands${nb}! Qualité, régularité, standardisation${nb}: préparez votre entreprise aux marchés compétitifs (locaux et internationaux). Améliorez vos compétences. Valorisez vos produits. Élargissez votre marché${nb}!`,
      level: "Fondation",
      certification: "Attestation fondamentale NAYOKAN/GLOWAY",
      audience:
        "Personnes du secteur de la transformation agricole ou intéressées par celle-ci, surtout les légumes (pour le marché d'exportation GLOWAY).",
      skills: [
        "Importance de la normalisation",
        "Spécification du produit et critères d'acceptation",
        "Formulation et maîtrise des mesures",
        "PONs et suivi du procédé",
        "Identification des lots et fabrication",
        "Vérification de la qualité",
        "Traçabilité, rappel et passage à l'échelle",
      ],
      dates: "Du 11 au 15 janvier 2027",
      time: "9h00 – 15h00",
      deadline: "7 janvier 2027",
      places: "30 apprenants, 1re cohorte",
    },
  },
};

export function registrationOpen(training: Training, now: Date = new Date()): boolean {
  return now < new Date(training.closesAt);
}
