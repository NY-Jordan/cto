import type { RecruitmentNeed } from "@/types/content";

/** Pré-sélection du besoin dans le formulaire entreprise depuis un CTA de la page. */
export const PREFILL_EVENT = "cto:prefill-need";
export const NEED_PARAM = "besoin";

export function requestHref(need: RecruitmentNeed) {
  return `/?${NEED_PARAM}=${need}#demande-recrutement`;
}

export function dispatchPrefill(need: RecruitmentNeed) {
  window.dispatchEvent(new CustomEvent<RecruitmentNeed>(PREFILL_EVENT, { detail: need }));
}
