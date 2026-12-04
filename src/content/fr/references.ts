import type { CaseStudy, ClientLogo, Testimonial } from "@/types/content";

/**
 * Références, témoignages et études de cas.
 * Uniquement des données réelles dont la publication est autorisée (`authorized: true`).
 * La section « Ils nous font confiance » est masquée tant que ces listes sont vides.
 */
export const clientLogos: ClientLogo[] = [];

export const testimonials: Testimonial[] = [];

export const caseStudies: CaseStudy[] = [];

export const publishedReferences = {
  logos: clientLogos.filter((item) => item.authorized),
  testimonials: testimonials.filter((item) => item.authorized),
  caseStudies: caseStudies.filter((item) => item.authorized),
};

export const hasPublishedReferences =
  publishedReferences.logos.length + publishedReferences.testimonials.length + publishedReferences.caseStudies.length > 0;
