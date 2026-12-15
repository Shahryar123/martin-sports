/**
 * Remote hosts that product/category/ambassador/homepage images may be
 * served from. Single source of truth for:
 * - `images.remotePatterns` in next.config.ts (what `/_next/image` will
 *   fetch and optimize),
 * - the CSP `img-src` directive in next.config.ts (raw `<img>` previews),
 * - the admin forms' image-field validation (see `isAllowedImageSrc`).
 *
 * Empty for now: every image is a local file under /public. When an image
 * CDN/storage host is chosen, add its exact hostname here (e.g.
 * "cdn.martinsports.pk"). Never use a wildcard like "**" — that turns the
 * image optimizer into an open proxy anyone can use to fetch and transcode
 * arbitrary third-party images on this server.
 *
 * Imported by next.config.ts, so keep this file free of path aliases and
 * runtime dependencies.
 */
export const ALLOWED_IMAGE_HOSTS: readonly string[] = [];

/** True for a site-relative path ("/products/x.jpg") or an https URL on an
 * allowed host. Rejects protocol-relative "//host/..." paths. */
export function isAllowedImageSrc(value: string): boolean {
  if (value.startsWith("/")) return !value.startsWith("//");
  try {
    const url = new URL(value);
    return url.protocol === "https:" && ALLOWED_IMAGE_HOSTS.includes(url.hostname);
  } catch {
    return false;
  }
}

export const IMAGE_SRC_ERROR =
  ALLOWED_IMAGE_HOSTS.length > 0
    ? `Enter a path starting with / or an https:// URL on: ${ALLOWED_IMAGE_HOSTS.join(", ")}`
    : "Enter a path starting with / (an image in the site's public folder)";
