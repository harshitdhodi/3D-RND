const DEFAULT_SITE_URL = "https://rndtechnosoft.com";

export function getSiteUrl(): URL {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL;

  try {
    return new URL(new URL(configuredUrl).origin);
  } catch {
    throw new Error(`Invalid NEXT_PUBLIC_SITE_URL: ${configuredUrl}`);
  }
}

export function getCanonicalUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, getSiteUrl()).toString();
}

export function normalizeMetadataText(value: string): string {
  return value.replace(/&amp;amp;|&amp;/gi, "&");
}
