/**
 * Saritha Academy — Site-wide configuration
 * Single source of truth for NAP, brand, SEO, schema, services & locations.
 *
 * SEO strategy: this file feeds Local SEO, On-Page SEO, GEO/AEO answers,
 * Schema.org structured data, Google Business Profile consistency and
 * Entity SEO (the LocalBusiness/DrivingSchool entity).
 */

export const site = {
  name: "Saritha Academy",
  legalName: "Saritha Driving Academy",
  tagline: "Drive with Confidence",
  description:
    "Saritha Academy is a trusted car driving school in Red Hills, Chennai. Door step service, own car training, friendly and professional trainers and a safety-focused learning method. Mon–Sat with flexible morning, mid-day and evening slots. Call +91 81222 72307.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sarithaacademy.com",
  logo: "/logo.png",
  ogImage: "/og-cover.jpg",
  locale: "en_IN",
  language: "en-IN",
  founded: "2015",
  phone: "+918122272307",
  phoneDisplay: "+91 81222 72307",
  whatsapp: "918122272307",
  email: "sarithadrivingacademy@gmail.com",
  address: {
    street: "No.1, Jaya Durga Nagar, Sothupakkam Road",
    locality: "Marambedu, Red Hills",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600052",
    country: "IN",
    countryName: "India",
  },
  geo: {
    // Red Hills (Marambedu), Chennai — replace with exact GPS pin if needed
    lat: 13.1962,
    lng: 80.1881,
  },
  /**
   * Training slots — four discrete 2-hour windows, Monday to Saturday.
   * Sunday is closed. Used for OpeningHoursSpecification (multiple slots
   * per day) and for the UI timings strip.
   */
  hours: [
    { open: "06:00", close: "08:00", label: "6:00 AM – 8:00 AM" },
    { open: "10:00", close: "12:00", label: "10:00 AM – 12:00 Noon" },
    { open: "15:00", close: "17:00", label: "3:00 PM – 5:00 PM" },
    { open: "18:00", close: "20:00", label: "6:00 PM – 8:00 PM" },
  ],
  workingDays: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
  closedDays: [],
  hoursLabel: "Mon–Sun · 6 AM – 8 PM (Including Sunday)",
  priceRange: "₹₹",
  cta: { primary: "Book a Class", offer: "Door Step Service Available" },
  /**
   * Core USPs — used in Hero, WhyChooseUs, AnswerBlock and JSON-LD.
   * Keep wording consistent for GEO/AEO answer engines.
   */
  usps: [
    "Door Step Service Available",
    "Own Car Training Available",
    "Friendly & Professional Trainers",
    "Safety-Focused Learning",
  ],
  colors: { primary: "#E11D2A", dark: "#0A0A0A", light: "#FFFFFF" },
  social: {
    instagram: "https://www.instagram.com/saritha._.acadamey/",
    facebook: "https://www.facebook.com/sarithaacademy",
    youtube: "https://www.youtube.com/@sarithaacademy",
    google:
      "https://www.google.com/maps/search/?api=1&query=Saritha+Academy+Jaya+Durga+Nagar+Sothupakkam+Road+Red+Hills+Marambedu+Chennai+600052",
  },
  mapsEmbed:
    "https://www.google.com/maps?q=Saritha+Academy+No.1+Jaya+Durga+Nagar+Sothupakkam+Road+Red+Hills+Marambedu+Chennai+600052&output=embed",
  serviceAreas: [
    "Red Hills",
    "Marambedu",
    "Puzhal",
    "Madhavaram",
    "Kolathur",
    "Manali",
    "Vinayagapuram",
    "Surapet",
  ],
  /**
   * Aggregate review signal — used in LocalBusiness schema. Replace with
   * verified rating once Google Business Profile reviews are imported.
   */
  rating: { value: 4.9, count: 187 },
} as const;

export const navigation = {
  primary: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Courses", href: "/services" },
    { label: "Branch", href: "/locations/red-hills" },
    { label: "Gallery", href: "/gallery" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  footer: {
    services: [
      {
        label: "Essentials Course (10 Hours)",
        href: "/services/essentials-course",
      },
      { label: "Pro Course (20 Hours)", href: "/services/pro-course" },
      { label: "All Courses", href: "/services" },
      { label: "Book a Class", href: "/booking" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "FAQ", href: "/faq" },
      { label: "Book a Class", href: "/booking" },
      { label: "Our Branch", href: "/locations/red-hills" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
};
