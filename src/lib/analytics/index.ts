import { getConsent } from "./consent";
import type { AnalyticsEventMap, AnalyticsEventName } from "./events";
import { debugProvider, googleAnalyticsProvider, metaPixelProvider, type AnalyticsProvider } from "./providers";

/**
 * AnalyticsService — couche de suivi indépendante du fournisseur.
 * Activer un fournisseur = définir sa variable d'environnement et charger son script
 * (voir README). Les fournisseurs soumis à consentement ne reçoivent rien sans accord.
 */
const providers: AnalyticsProvider[] = [
  ...(process.env.NODE_ENV === "development" ? [debugProvider] : []),
  ...(process.env.NEXT_PUBLIC_GA_ID ? [googleAnalyticsProvider] : []),
  ...(process.env.NEXT_PUBLIC_META_PIXEL_ID ? [metaPixelProvider] : []),
];

export const analyticsRequiresConsent = providers.some((provider) => provider.requiresConsent);

export function track<E extends AnalyticsEventName>(event: E, payload: AnalyticsEventMap[E]) {
  if (typeof window === "undefined") return;
  const consent = getConsent();
  for (const provider of providers) {
    if (provider.requiresConsent && consent !== "granted") continue;
    try {
      provider.track(event, payload);
    } catch {
      /* un fournisseur défaillant ne doit jamais casser l'interface */
    }
  }
}

export type { AnalyticsEventMap, AnalyticsEventName };
