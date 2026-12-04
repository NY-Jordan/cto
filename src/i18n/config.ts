import type { Locale } from "@/types/content";

/**
 * Langues du site. Le français est servi sans préfixe d'URL.
 * Pour ajouter l'anglais : créer src/content/en/ (mêmes exports que src/content/fr/),
 * l'enregistrer dans src/content/index.ts, puis introduire un segment app/[locale].
 */
export const locales: Locale[] = ["fr"];
export const defaultLocale: Locale = "fr";

export const htmlLang: Record<Locale, string> = { fr: "fr-CM", en: "en" };
export const ogLocale: Record<Locale, string> = { fr: "fr_FR", en: "en_US" };
