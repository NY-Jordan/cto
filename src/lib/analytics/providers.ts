import type { AnalyticsEventMap, AnalyticsEventName } from "./events";

export interface AnalyticsProvider {
  name: string;
  /** Le fournisseur dépose-t-il des traceurs nécessitant un consentement ? */
  requiresConsent: boolean;
  track<E extends AnalyticsEventName>(event: E, payload: AnalyticsEventMap[E]): void;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/** Journalisation en développement : aucun traceur, aucun consentement requis. */
export const debugProvider: AnalyticsProvider = {
  name: "debug",
  requiresConsent: false,
  track(event, payload) {
    console.info(`[analytics] ${event}`, payload);
  },
};

/** Google Analytics 4 — le script gtag.js doit être chargé après consentement. */
export const googleAnalyticsProvider: AnalyticsProvider = {
  name: "ga4",
  requiresConsent: true,
  track(event, payload) {
    window.gtag?.("event", event, payload);
  },
};

/** Meta Pixel — le script fbevents.js doit être chargé après consentement. */
export const metaPixelProvider: AnalyticsProvider = {
  name: "meta",
  requiresConsent: true,
  track(event, payload) {
    window.fbq?.("trackCustom", event, payload);
  },
};
