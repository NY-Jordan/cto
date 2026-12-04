/**
 * Catalogue des événements de conversion suivis par le site.
 * Les noms sont indépendants du fournisseur (GA4, Meta Pixel, Matomo…).
 */
export interface AnalyticsEventMap {
  page_view: { path: string };
  cta_click: { cta: string; location: string };
  service_view: { service: string; location: string };
  recruitment_form_open: { source: string };
  recruitment_form_step: { step: number; step_name: string };
  recruitment_form_abandon: { last_step: number };
  recruitment_request_submitted: { need: string; mode: "api" | "demo" };
  whatsapp_click: { location: string };
  phone_click: { location: string };
  email_click: { location: string };
  jobs_view: { count: number };
  job_apply_click: { job_id: string };
  application_submitted: { mode: "api" | "demo"; has_job: boolean };
}

export type AnalyticsEventName = keyof AnalyticsEventMap;
