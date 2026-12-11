export const SITE_URL = "https://allmuslimwelfare.com";
export const SITE_NAME = "All Muslim Welfare Society India";
export const SITE_SHORT_NAME = "AMWSI";
export const DEFAULT_TITLE = "All Muslim Welfare Society India | Education, Healthcare & Social Welfare";
export const DEFAULT_DESCRIPTION =
  "All Muslim Welfare Society India (AMWSI) promotes education, healthcare awareness, and community welfare initiatives across India.";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.jpg`;

export function toAbsoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}
