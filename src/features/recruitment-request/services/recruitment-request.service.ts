import { postToApi, type SubmissionResult } from "@/services/api-client";
import type { RecruitmentRequest } from "../schemas/recruitment-request.schema";

/**
 * RecruitmentRequestService — transmission des demandes entreprises.
 * Contrat attendu côté API : POST /recruitment-requests (JSON) → 201 { reference }.
 * L'API doit revalider les données (même schéma Zod / règles Laravel), limiter le débit
 * et rejeter les soumissions dont le champ `website` est renseigné.
 */
export const RecruitmentRequestService = {
  async submit(request: RecruitmentRequest): Promise<SubmissionResult> {
    const { website, ...payload } = request;
    if (website) return { status: "error", message: "Soumission refusée." };
    return postToApi(
      "/recruitment-requests",
      JSON.stringify({ ...payload, source: "landing", submittedAt: new Date().toISOString() }),
      { "Content-Type": "application/json" },
    );
  },
};
