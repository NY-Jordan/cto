import { jobOffers } from "@/content";
import { apiBaseUrl } from "@/services/api-client";
import type { JobOffer } from "@/types/content";

/**
 * JobService — lecture des offres d'emploi.
 * Sans API : offres déclarées dans src/content/fr/jobs.ts.
 * Avec API : GET /jobs → JobOffer[] (revalidé toutes les 10 minutes).
 */
export const JobService = {
  async list(): Promise<JobOffer[]> {
    if (apiBaseUrl) {
      try {
        const response = await fetch(`${apiBaseUrl}/jobs`, { next: { revalidate: 600 } });
        if (response.ok) return sortByDate((await response.json()) as JobOffer[]);
      } catch {
        /* repli sur les offres locales */
      }
    }
    return sortByDate(jobOffers.filter((job) => job.published));
  },
};

function sortByDate(jobs: JobOffer[]) {
  return [...jobs].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
