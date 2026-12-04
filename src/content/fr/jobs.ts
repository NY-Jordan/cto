import type { JobOffer } from "@/types/content";

/**
 * Offres d'emploi publiées en attendant la connexion à l'API.
 * Uniquement des offres réelles. Exemple de structure :
 *
 * {
 *   id: "2026-001",
 *   title: "Responsable administratif et financier",
 *   location: "Douala",
 *   contract: "CDI",
 *   sector: "Industrie et production",
 *   publishedAt: "2026-12-01",
 *   summary: "…",
 *   description: "…",
 *   published: true,
 * }
 */
export const jobOffers: JobOffer[] = [];
