import type { Dictionary } from "./en";

// French UI text. French puts a non-breaking space before ! ? : so the mark
// never wraps onto its own line.
export const fr: Dictionary = {
  common: {
    optional: "facultatif",
    select: "Sélectionnez…",
    reference: "RÉF",
    heardAbout: {
      label: "Comment avez-vous entendu parler de nous ?",
      options: {
        "Search engine": "Moteur de recherche",
        "Social media": "Réseaux sociaux",
        "Friend or colleague": "Ami ou collègue",
        "Higher institute or other institution": "Institut supérieur ou autre établissement",
        "Partner organisation": "Organisation partenaire",
        Event: "Événement",
        "News or media": "Presse ou médias",
        Other: "Autre",
      },
    },
  },

  trainingPage: {
    meta: {
      dates: "Dates de formation",
      time: "Horaire",
      location: "Lieu",
      places: "Places",
      deadline: "Date limite d'inscription",
    },
    registerBy: (date: string) => `Inscrivez-vous jusqu'au ${date}`,
    learnHeading: "Compétences à acquérir.",
    audienceHeading: "Qui peut participer ?",
    certificationHeading: "Certification.",
    certificationBody: (certification: string) => `${certification}.`,
    closedEyebrow: "Inscription",
    closedBody: "Contactez le Startup Centre pour connaître la prochaine session.",
    contactTitle: "Nous rendre visite ou nous contacter",
    contactCta: "Nos coordonnées",
    otherLanguage: "English version",
  },

  trainingForm: {
    eyebrow: "Formulaire d'inscription",
    title: "Réservez votre place.",
    helper: "Cela prend environ deux minutes. Les champs marqués * sont obligatoires.",
    labels: {
      fullName: "Nom complet",
      phone: "Téléphone / WhatsApp",
      email: "E-mail",
      town: "Ville",
      organisation: "Entreprise ou organisation",
      profile: "Quelle situation vous correspond le mieux ?",
      products: "Que transformez-vous, ou prévoyez-vous de transformer ?",
    },
    productsHint: "Par exemple : légumes séchés, épices, farines.",
    profiles: {
      processor: "Je transforme déjà des produits agricoles",
      planning: "Je prévois de me lancer dans la transformation",
      farmer: "Agriculteur ou membre d'une coopérative",
      student: "Étudiant",
      other: "Autre",
    },
    honeypot: "Laissez ce champ vide",
    consent: "J'accepte que Nayokan me contacte au sujet de cette formation.",
    consentNote: "Nous utilisons vos informations uniquement pour organiser la formation.",
    privacyNote: "Vos informations sont transmises uniquement à l'équipe du Startup Centre.",
    submit: "S'inscrire",
    sending: "Envoi…",
    successTitle: "Inscription reçue.",
    successBody:
      "Merci. L'équipe du Startup Centre vous appellera pour confirmer votre place. Conservez votre référence pour tout échange.",
    successBack: "Retour au Startup Centre",
    closed: "Les inscriptions à cette formation sont closes.",
    failed: "Nous n'avons pas pu enregistrer votre inscription. Veuillez réessayer, ou appelez-nous pour vous inscrire.",
    errors: {
      fullName: "Votre nom complet est obligatoire.",
      phone: "Un numéro de téléphone ou WhatsApp est obligatoire.",
      email: "Saisissez une adresse e-mail valide, ou laissez ce champ vide.",
      town: "Votre ville est obligatoire.",
      profile: "Choisissez l'option qui vous correspond le mieux.",
      consentContact: "Votre accord pour être contacté est obligatoire.",
    },
  },
};
