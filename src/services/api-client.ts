/**
 * Client HTTP commun aux services métier.
 *
 * Mode « api »  : NEXT_PUBLIC_API_BASE_URL est défini (ex. https://api.cto.cm/v1, API Laravel).
 * Mode « demo » : aucune API configurée. Les formulaires restent utilisables mais
 *                 AUCUNE donnée n'est transmise ni conservée, et l'interface le dit clairement.
 */
export type ServiceMode = "api" | "demo";

export const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? null;
export const serviceMode: ServiceMode = apiBaseUrl ? "api" : "demo";

export type SubmissionResult =
  | { status: "success"; reference?: string }
  | { status: "demo" }
  | { status: "error"; message: string; fieldErrors?: Record<string, string> };

const DEFAULT_ERROR =
  "Votre demande n'a pas pu être transmise. Veuillez réessayer dans quelques instants.";

export async function postToApi(path: string, body: BodyInit, headers?: HeadersInit): Promise<SubmissionResult> {
  if (!apiBaseUrl) return { status: "demo" };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);

  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      method: "POST",
      body,
      headers: { Accept: "application/json", ...headers },
      signal: controller.signal,
    });
    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      const payload = (data ?? {}) as { message?: string; errors?: Record<string, string[]> };
      const fieldErrors = payload.errors
        ? Object.fromEntries(Object.entries(payload.errors).map(([key, messages]) => [key, messages[0] ?? ""]))
        : undefined;
      if (response.status === 429) {
        return { status: "error", message: "Trop de tentatives. Merci de patienter avant de réessayer." };
      }
      return { status: "error", message: payload.message ?? DEFAULT_ERROR, fieldErrors };
    }

    const reference = (data as { reference?: string } | null)?.reference;
    return { status: "success", reference };
  } catch {
    return { status: "error", message: DEFAULT_ERROR };
  } finally {
    clearTimeout(timeout);
  }
}
