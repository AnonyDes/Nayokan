import { en, type Dictionary } from "./en";
import { fr } from "./fr";
import type { Locale } from "./locales";

export * from "./locales";
export type { Dictionary, TrainingFormText, CommonText } from "./en";

const dictionaries: Record<Locale, Dictionary> = { en, fr };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
