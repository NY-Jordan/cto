import { postToApi, type SubmissionResult } from "@/services/api-client";
import type { CandidateApplication } from "../schemas/candidate-application.schema";

/**
 * CandidateApplicationService — transmission des candidatures.
 * Contrat attendu : POST /applications (multipart/form-data) → 201 { reference }.
 * Le CV n'est jamais conservé côté navigateur (ni localStorage, ni IndexedDB).
 * L'API doit vérifier le type MIME réel du fichier, sa taille, l'analyser (antivirus)
 * et le stocker hors de la racine publique.
 */
export const CandidateApplicationService = {
  async submit(application: CandidateApplication): Promise<SubmissionResult> {
    const { website, cv, consent, ...fields } = application;
    if (website) return { status: "error", message: "Soumission refusée." };

    const body = new FormData();
    for (const [key, value] of Object.entries(fields)) {
      if (typeof value === "string" && value.length > 0) body.append(key, value);
    }
    body.append("consent", String(consent));
    body.append("cv", cv, cv.name);
    return postToApi("/applications", body);
  },
};
