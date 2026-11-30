export function requestLine(url: string): string {
  try {
    const parsed = new URL(url);
    const query = [...parsed.searchParams]
      .map(([key, value]) =>
        key === 's' ? `s=${value.slice(0, 6)}…` : `${key}=${encodeURIComponent(value)}`,
      )
      .join('&');
    return `GET ${parsed.pathname}${query ? `?${query}` : ''}`;
  } catch {
    return 'GET /api/card/…';
  }
}
