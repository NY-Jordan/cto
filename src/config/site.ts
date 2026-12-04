/**
 * Informations institutionnelles de CTO.
 *
 * RÈGLE : ne renseigner que des informations réelles et validées par la direction.
 * Toute valeur laissée à `null` est automatiquement masquée sur le site
 * (footer, données structurées, bouton WhatsApp, liens sociaux…).
 */

export const siteConfig = {
  shortName: "CTO",
  legalName: "Central Touristique d'Orientation",
  descriptor: "Recrutement & Conseil RH",
  tagline: "Connecter les talents. Accélérer votre croissance.",
  description:
    "CTO, cabinet de recrutement et de conseil RH au Cameroun : recrutement et sélection, chasse de têtes, évaluation des talents et accompagnement RH des entreprises.",
  /** URL publique du site, utilisée pour le SEO (canonical, sitemap, Open Graph). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  country: "Cameroun",
  countryCode: "CM",
  /** Zones effectivement couvertes : à valider avant publication. */
  areaServed: ["Cameroun"] as string[],

  /** Affiche le brief photographique dans les emplacements photo non encore fournis. */
  showPhotoBriefs: true,
} as const;

export interface ContactConfig {
  address: string | null;
  city: string | null;
  phone: string | null;
  /** Format international sans espaces ni « + » pour wa.me (ex. 2376XXXXXXXX). */
  whatsapp: string | null;
  email: string | null;
  openingHours: string | null;
}

export const contactConfig: ContactConfig = {
  address: null,
  city: null,
  phone: null,
  whatsapp: null,
  email: null,
  openingHours: null,
};

export interface SocialLink {
  network: "linkedin" | "facebook" | "instagram";
  label: string;
  url: string | null;
}

export const socialLinks: SocialLink[] = [
  { network: "linkedin", label: "LinkedIn", url: null },
  { network: "facebook", label: "Facebook", url: null },
  { network: "instagram", label: "Instagram", url: null },
];

export const activeSocialLinks = socialLinks.filter(
  (link): link is SocialLink & { url: string } => Boolean(link.url),
);

export type ContactChannel = "whatsapp" | "phone" | "email" | "form";

/** Lien de contact direct le plus pertinent disponible, sinon le formulaire. */
export function getDirectContact(): { href: string; channel: ContactChannel } {
  if (contactConfig.whatsapp) return { href: `https://wa.me/${contactConfig.whatsapp}`, channel: "whatsapp" };
  if (contactConfig.phone) return { href: `tel:${contactConfig.phone.replace(/\s+/g, "")}`, channel: "phone" };
  if (contactConfig.email) return { href: `mailto:${contactConfig.email}`, channel: "email" };
  return { href: "/#demande-recrutement", channel: "form" };
}

export const hasAnyContact = Object.values(contactConfig).some(Boolean);
