/**
 * Saritha Academy — Branch & RTO data
 * Drives /locations, /locations/[slug], LocationsGrid, schema.org local data,
 * sitemap entries and footer links.
 *
 * NOTE: Saritha Academy currently operates a SINGLE branch at Red Hills,
 * Chennai. This file is structured so additional branches can be added
 * later without any component changes — just append another object to the
 * `locations` array.
 */

export type RtoOffice = {
  code: string;
  name: string;
  address: string;
  distanceKm: number;
  services: string[];
};

export type RtoDetails = {
  primary: string;
  summary: string;
  offices: RtoOffice[];
  fees: { label: string; amount: string }[];
  documents: string[];
  testTrack: {
    name: string;
    address: string;
    components: string[];
  };
  assistance: string[];
};

export type Location = {
  slug: string;
  name: string;
  displayName: string;
  pincode: string;
  region: string;
  rto: string;
  rtoDetails: RtoDetails;
  distanceFromBranch: string;
  drivingMinutes: number;
  geo: { lat: number; lng: number };
  serviceRadiusKm: number;
  nearby: string[];
  landmarks: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  quickAnswer: string;
  highlights: string[];
  branchAddress: string;
  branchHours: string;
  faqs: { q: string; a: string }[];
  keywords: string[];
};

export const locations: Location[] = [
  {
    slug: "red-hills",
    name: "Red Hills",
    displayName: "Red Hills, Chennai",
    pincode: "600052",
    region: "North Chennai",
    rto: "TN-19 Tiruvallur RTO",
    distanceFromBranch: "0 km — branch location",
    drivingMinutes: 0,
    geo: { lat: 13.1962, lng: 80.1881 },
    serviceRadiusKm: 8,
    nearby: [
      "Marambedu",
      "Puzhal",
      "Madhavaram",
      "Kolathur",
      "Manali",
      "Vinayagapuram",
      "Surapet",
    ],
    landmarks: [
      "Sothupakkam Road",
      "Red Hills Bus Stand",
      "Jaya Durga Nagar",
      "Puzhal Lake",
    ],
    metaTitle:
      "Driving School in Red Hills, Chennai | Saritha Academy (Branch)",
    metaDescription:
      "Saritha Academy is a trusted driving school in Red Hills, Chennai. Door step service, own car training, friendly professional trainers and safety-focused learning. Mon–Sat slots. Call +91 81222 72307.",
    h1: "Driving School in Red Hills, Chennai",
    intro:
      "Our branch is located at No.1, Jaya Durga Nagar, Sothupakkam Road, Red Hills (Marambedu), Chennai 600052. Saritha Academy offers 10-hour Essentials and 20-hour Pro courses with door step service across Red Hills, Marambedu, Puzhal, Madhavaram, Kolathur and Manali. Students train on their own car with our friendly, professional trainers using a safety-focused method — Mon to Sat in four flexible 2-hour slots.",
    quickAnswer:
      "Saritha Academy is a leading driving school in Red Hills, Chennai. Our branch on Sothupakkam Road offers door step service, own car training, friendly professional trainers and a safety-focused learning method — with 10-hour Essentials and 20-hour Pro courses, open Monday to Sunday from 6 AM to 8 PM (including Sunday).",
    highlights: [
      "Door step service available",
      "Own car training (manual or automatic)",
      "Friendly & professional trainers",
      "Safety-focused learning method",
      "Mon–Sun · 6 AM – 8 PM (Including Sunday)",
    ],
    branchAddress:
      "Saritha Academy, No.1, Jaya Durga Nagar, Sothupakkam Road, Red Hills, Marambedu, Chennai 600052, Tamil Nadu, India",
    branchHours: "Mon–Sun · 6 AM – 8 PM (Including Sunday)",
    rtoDetails: {
      primary: "Tiruvallur RTO (TN-19)",
      summary:
        "Red Hills and surrounding areas served by our branch fall under TN-19 Tiruvallur RTO. Please ensure your Learner's Licence (LLR) or driving licence is in hand before training begins — it is a mandatory requirement at Saritha Academy.",
      offices: [
        {
          code: "TN-19",
          name: "Tiruvallur Regional Transport Office",
          address:
            "RTO Office, Tiruvallur – Chennai Bypass Rd, Tiruvallur 602001",
          distanceKm: 18,
          services: [
            "Learner's Licence (LLR)",
            "Driving Licence (DL) — LMV (Car) test",
            "Two-Wheeler Licence",
            "LLR & DL renewal",
          ],
        },
        {
          code: "TN-18",
          name: "Ambattur Regional Transport Office (alternate)",
          address: "RTO Office, Ambattur Industrial Estate, Chennai 600058",
          distanceKm: 12,
          services: [
            "LLR (online & in-person)",
            "DL test for select pincodes",
            "Address change & duplicate DL",
          ],
        },
      ],
      fees: [
        { label: "Learner's Licence (LLR) — Government Fee", amount: "₹200" },
        {
          label: "Driving Licence (LMV / Car) — Government Fee",
          amount: "₹716",
        },
        { label: "LLR Online Test Fee", amount: "₹50" },
        { label: "Smart Card DL Fee", amount: "₹200" },
        { label: "DL Renewal (after 20 years)", amount: "₹416" },
      ],
      documents: [
        "License or LLR for the trainee (mandatory)",
        "Mask",
        "‘L’ Sticker on the car",
        "Car RC and Insurance papers",
        "Any damage during training is subject to insurance claim",
      ],
      testTrack: {
        name: "Tiruvallur RTO Driving Test Track",
        address:
          "Tiruvallur RTO Test Track, Chennai – Tiruvallur High Road, Tiruvallur 602001",
        components: [
          "H-shape reverse parking",
          "8-shape figure",
          "Parallel parking bay",
          "Uphill (gradient) start",
          "Straight-line driving on marked lane",
        ],
      },
      assistance: [
        "Door step pick-up & drop for training",
        "Own car training — manual or automatic",
        "Friendly, professional trainers",
        "Safety-focused, structured curriculum",
        "Flexible 2-hour batches Mon–Sat",
      ],
    },
    faqs: [
      {
        q: "Where is Saritha Academy located in Red Hills?",
        a: "Saritha Academy is at No.1, Jaya Durga Nagar, Sothupakkam Road, Red Hills (Marambedu), Chennai 600052. We're open Monday to Saturday across four flexible 2-hour slots: 6–8 AM, 10 AM–12 Noon, 3–5 PM and 6–8 PM. Sunday is closed.",
      },
      {
        q: "Do you offer door step service?",
        a: "Yes — door step service is available across Red Hills, Marambedu, Puzhal, Madhavaram, Kolathur, Manali, Vinayagapuram and Surapet. Our trainer comes to your location and trains you on your own car.",
      },
      {
        q: "Which courses does Saritha Academy offer?",
        a: "We offer two structured courses: the 10-hour Essentials Course (basics, safety, parking, evening driving, basic maintenance) and the 20-hour Pro Course (advanced methods, highway & steep-road driving, parallel parking, ground dynamics and detailed maintenance).",
      },
      {
        q: "What are the mandatory requirements to start training?",
        a: "You must have a valid Licence or LLR for the trainee, a mask, an ‘L’ sticker on the car, and valid car RC and insurance papers. Any damage during training is subject to the car's insurance claim.",
      },
      {
        q: "What should I keep in the car for sessions?",
        a: "Recommended items inside the car: umbrella, dustbin, sanitizer, soft cloth (2 nos), first aid kit, water bottle, tissue paper and a torchlight.",
      },
      {
        q: "What are the training timings?",
        a: "Monday to Saturday in four 2-hour slots: 6:00 AM – 8:00 AM, 10:00 AM – 12:00 Noon, 3:00 PM – 5:00 PM and 6:00 PM – 8:00 PM. Sunday is closed.",
      },
    ],
    keywords: [
      "driving school red hills",
      "driving school in red hills chennai",
      "car driving classes red hills",
      "door step driving classes chennai",
      "own car driving training chennai",
      "saritha academy red hills",
      "driving school marambedu 600052",
    ],
  },
];

export const getLocationBySlug = (slug: string) =>
  locations.find((l) => l.slug === slug);

/** Convenience: the single branch. Used by index page, footer, etc. */
export const branch = locations[0];
