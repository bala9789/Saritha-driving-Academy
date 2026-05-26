import { site } from "@/config/site";

/** Build absolute canonical URL for a path. */
export const absoluteUrl = (path = "/") => {
  const base = site.url.replace(/\/$/, "");
  return path.startsWith("http")
    ? path
    : `${base}${path.startsWith("/") ? path : `/${path}`}`;
};

/** Default OG / Twitter metadata defaults reused across pages. */
export const defaultOpenGraph = {
  type: "website" as const,
  siteName: site.name,
  locale: site.locale,
  images: [
    {
      url: absoluteUrl(site.ogImage),
      width: 1200,
      height: 630,
      alt: `${site.name} — ${site.tagline}`,
    },
  ],
};

export const defaultTwitter = {
  card: "summary_large_image" as const,
  title: site.name,
  description: site.description,
  images: [absoluteUrl(site.ogImage)],
};

/** Helper to build full Next.js Metadata objects for a page. */
type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
};

export function buildMetadata({
  title,
  description,
  path,
  image,
  keywords,
}: PageSeo) {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      ...defaultOpenGraph,
      title,
      description,
      url,
      images: image
        ? [{ url: absoluteUrl(image), width: 1200, height: 630, alt: title }]
        : defaultOpenGraph.images,
    },
    twitter: {
      ...defaultTwitter,
      title,
      description,
      images: image ? [absoluteUrl(image)] : defaultTwitter.images,
    },
    other: {
      "geo.region": "IN-TN",
      "geo.placename": "Red Hills, Chennai",
      "geo.position": `${site.geo.lat};${site.geo.lng}`,
      ICBM: `${site.geo.lat}, ${site.geo.lng}`,
    },
  };
}
