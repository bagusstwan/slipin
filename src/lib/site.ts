export const SITE_URL = "https://slipin-azure.vercel.app";

export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "").replace(
  /\/+$/,
  ""
);

export const SITE_NAME = "Slipin";

export const SITE_TAGLINE =
  "Laporan pendapatan bersih terverifikasi untuk pekerja gig";

export const SITE_DESCRIPTION =
  "Susun laporan pendapatan bersih pekerja gig dari berbagai platform setelah dikurangi biaya operasional, lengkap dengan simulasi aman dan kendali izin penuh.";

export const OPEN_GRAPH_IMAGES = [
  {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${SITE_NAME} — ${SITE_TAGLINE}`,
  },
];

export const TWITTER_IMAGES = [
  {
    url: "/twitter-image",
    width: 1200,
    height: 630,
    alt: `${SITE_NAME} — ${SITE_TAGLINE}`,
  },
];

/**
 * Mengubah path relatif menjadi URL absolut berbasis SITE_URL tanpa garis miring ganda.
 */
export function absoluteUrl(path = "/"): string {
  const cleaned = path
    .trim()
    .replace(/\/{2,}/g, "/")
    .replace(/^\/+|\/+$/g, "");
  if (!cleaned) {
    return `${SITE_URL}/`;
  }
  return `${SITE_URL}/${cleaned}`;
}
