import { site } from "@/config/site";
import { services } from "@/config/services";
import { absoluteUrl } from "./seo";

/** Renders a JSON-LD script tag. */
export const jsonLd = (data: unknown) => ({
  __html: JSON.stringify(data).replace(/</g, "\\u003c"),
});

/** Combined LocalBusiness + DrivingSchool schema (primary entity). */
export const drivingSchoolSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "DrivingSchool", "EducationalOrganization"],
  "@id": `${site.url}#drivingschool`,
  name: site.name,
  legalName: site.legalName,
  alternateName: "Saritha Driving School",
  description: site.description,
  url: site.url,
  logo: absoluteUrl(site.logo),
  image: [absoluteUrl(site.ogImage)],
  telephone: site.phone,
  email: site.email,
  priceRange: site.priceRange,
  foundingDate: site.founded,
  slogan: site.tagline,
  currenciesAccepted: "INR",
  paymentAccepted: [
    "Cash",
    "UPI",
    "Debit Card",
    "Credit Card",
    "Bank Transfer",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  hasMap: site.social.google,
  areaServed: {
    "@type": "Place",
    name: "Red Hills, Chennai",
  },
  openingHoursSpecification: site.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: site.workingDays.map((d) => `https://schema.org/${d}`),
    opens: h.open,
    closes: h.close,
  })),
  sameAs: [
    site.social.instagram,
    site.social.facebook,
    site.social.youtube,
    site.social.google,
  ],
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    name: s.name,
    description: s.metaDescription,
    url: `${site.url}/services/${s.slug}`,
    priceCurrency: "INR",
  })),
  potentialAction: {
    "@type": "ReserveAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${site.url}/booking`,
      inLanguage: site.language,
      actionPlatform: [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform",
      ],
    },
    result: { "@type": "Reservation", name: "Driving Class Booking" },
  },
});

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}#organization`,
  name: site.name,
  url: site.url,
  logo: absoluteUrl(site.logo),
  sameAs: [site.social.instagram, site.social.facebook, site.social.youtube],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: site.phone,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Tamil", "Hindi", "Telugu"],
    },
  ],
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}#website`,
  url: site.url,
  name: site.name,
  description: site.description,
  inLanguage: site.language,
  publisher: { "@id": `${site.url}#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: `${site.url}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
});

export const breadcrumbSchema = (items: { name: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.href),
  })),
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const serviceSchema = (s: (typeof services)[number]) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: s.name,
  name: s.title,
  description: s.metaDescription,
  url: `${site.url}/services/${s.slug}`,
  provider: { "@id": `${site.url}#drivingschool` },
  areaServed: { "@type": "Place", name: "Red Hills, Chennai" },
  offers: {
    "@type": "Offer",
    price: s.price.replace(/[^0-9]/g, "").slice(0, 5) || "6500",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
    url: `${site.url}/services/${s.slug}`,
  },
});

export const webPageSchema = (p: {
  name: string;
  description: string;
  path: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${absoluteUrl(p.path)}#webpage`,
  url: absoluteUrl(p.path),
  name: p.name,
  description: p.description,
  inLanguage: site.language,
  isPartOf: { "@id": `${site.url}#website` },
  about: { "@id": `${site.url}#drivingschool` },
});

export const reviewSchema = (
  reviews: { name: string; rating: number; text: string; date?: string }[],
) =>
  reviews.map((r) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    author: { "@type": "Person", name: r.name },
    reviewBody: r.text,
    reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    itemReviewed: { "@id": `${site.url}#drivingschool` },
    datePublished: r.date || "2025-12-01",
  }));

export const blogPostingSchema = (p: {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  date: string;
  author: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.excerpt,
  image: absoluteUrl(p.cover),
  datePublished: p.date,
  dateModified: p.date,
  author: { "@type": "Organization", name: p.author },
  publisher: { "@id": `${site.url}#organization` },
  mainEntityOfPage: absoluteUrl(`/blog/${p.slug}`),
});

/**
 * Service-area schema for individual location pages — combines a Place node
 * with a GeoCircle (lat/lng + radius) so Google understands the exact area
 * we serve from the Red Hills branch.
 */
export const locationServiceSchema = (l: {
  slug: string;
  name: string;
  displayName: string;
  pincode: string;
  geo: { lat: number; lng: number };
  serviceRadiusKm: number;
  intro: string;
  nearby: string[];
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Car Driving Classes",
  name: `Car Driving Classes in ${l.displayName}`,
  description: l.intro,
  url: `${site.url}/locations/${l.slug}`,
  provider: { "@id": `${site.url}#drivingschool` },
  areaServed: {
    "@type": "Place",
    name: l.displayName,
    address: {
      "@type": "PostalAddress",
      addressLocality: l.name,
      postalCode: l.pincode,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: l.geo.lat,
        longitude: l.geo.lng,
      },
      geoRadius: `${l.serviceRadiusKm * 1000}`,
    },
    containsPlace: l.nearby.map((n) => ({ "@type": "Place", name: n })),
  },
  offers: {
    "@type": "Offer",
    priceCurrency: "INR",
    price: "6500",
    availability: "https://schema.org/InStock",
    url: `${site.url}/locations/${l.slug}`,
  },
});
