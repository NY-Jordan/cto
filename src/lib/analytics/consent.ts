export type ConsentState = "unknown" | "granted" | "denied";

const STORAGE_KEY = "cto-analytics-consent";
const listeners = new Set<(state: ConsentState) => void>();

export function getConsent(): ConsentState {
  if (typeof window === "undefined") return "unknown";
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : "unknown";
  } catch {
    return "unknown";
  }
}

export function setConsent(state: Exclude<ConsentState, "unknown">) {
  try {
    window.localStorage.setItem(STORAGE_KEY, state);
  } catch {
    /* stockage indisponible : le choix vaut pour la session */
  }
  listeners.forEach((listener) => listener(state));
}

export function onConsentChange(listener: (state: ConsentState) => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
