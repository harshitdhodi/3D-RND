const ADMIN_BASE_URL =
  (process.env.NEXT_PUBLIC_API_URL || "https://www.admin.rndtechnosoft.com").replace(
    /\/+$/,
    ""
  );

/**
 * Resolves relative `/uploads/...` image paths against the Admin base URL
 * (`https://www.admin.rndtechnosoft.com` by default).
 */
export function resolveImageUrl(path?: string | null): string {
  if (!path || typeof path !== "string") return "";
  const trimmed = path.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("/uploads/")) {
    return `${ADMIN_BASE_URL}${trimmed}`;
  }
  return trimmed;
}
