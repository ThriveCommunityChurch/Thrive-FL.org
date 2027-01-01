/**
 * Rethrow when the API is down (network error, 5xx, 408, 429), so Next keeps serving the last
 * good copy of a cached page instead of caching an error. Other errors return to the caller.
 */
export function rethrowIfOutage(error: unknown): void {
  const { statusCode, digest } = (error ?? {}) as { statusCode?: number; digest?: unknown };

  // notFound() and redirect() inside a try block
  if (typeof digest === "string" && digest.startsWith("NEXT_")) return;

  const isClientError =
    statusCode !== undefined &&
    statusCode >= 400 &&
    statusCode < 500 &&
    statusCode !== 408 &&
    statusCode !== 429;

  if (!isClientError) throw error;
}
