// Turns technical errors into messages a visitor can act on.
export function friendlyError(err: unknown, fallback: string): string {
  const message = err instanceof Error ? err.message : "";

  if (/failed to fetch|networkerror|load failed|network request failed/i.test(message)) {
    return "We couldn't connect to our servers. Please check your internet connection and try again.";
  }

  return message || fallback;
}
