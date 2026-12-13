export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    const originHost = new URL(origin).host;
    const requestHost = new URL(request.url).host;
    const allowedHosts = new Set([
      requestHost,
      "localhost",
      "localhost:3000",
      "127.0.0.1",
      "127.0.0.1:3000",
    ]);
    const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    if (configuredUrl) {
      allowedHosts.add(new URL(configuredUrl).host);
    }
    return allowedHosts.has(originHost);
  } catch {
    return false;
  }
}
