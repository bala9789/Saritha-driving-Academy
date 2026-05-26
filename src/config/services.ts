/**
 * Saritha Academy — Course catalogue
 * Two structured courses: Essentials (10 hours) and Pro (20 hours).
 * Drives /services, /services/[slug], ServicesGrid, BookingForm,
 * sitemap and schema.org Service nodes.
 */

export type ServiceCurriculumItem = { title: string; description: string };
export type ServiceBenefit = { title: string; description: string };
export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  title: string;
  h1: string;
  tagline: string;
  intro: string;
  duration: string;
  classes: string;
  price: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  whoFor: string[];
  highlights: string[];
  curriculum: ServiceCurriculumItem[];
  benefits: ServiceBenefit[];
  faqs: ServiceFaq[];
};

export const services: Service[] = [
  {
    slug: "essentials-course",
    name: "Essentials Course",
    title: "Essentials Car Driving Course (10 Hours)",
    h1: "Essentials Car Driving Course — 10 Hours",
    tagline:
      "A focused 10-hour program covering car basics, safe driving methods, parking and real Chennai traffic — taught on your own car with door step pick-up.",
    intro:
      "The Essentials Course at Saritha Academy is a 10-hour, beginner-friendly program designed to get you confidently behind the wheel. Sessions are conducted on your own car with our friendly, professional trainers using a safety-focused method. Door step service is available so you can train from your home or office. Mon–Sat in four flexible 2-hour slots: 6–8 AM, 10 AM–12 Noon, 3–5 PM and 6–8 PM.",
    duration: "10 Hours",
    classes: "5 sessions × 2 hours (flexible)",
    price: "Call for fee",
    metaTitle:
      "Essentials Car Driving Course (10 Hours) | Saritha Academy, Red Hills Chennai",
    metaDescription:
      "10-hour Essentials car driving course at Saritha Academy, Red Hills, Chennai. Door step service, own car training, friendly professional trainers and safety-focused learning. Mon–Sat slots. Call +91 81222 72307.",
    keywords: [
      "10 hour car driving course chennai",
      "essentials driving course red hills",
      "car driving classes red hills chennai",
      "door step driving classes chennai",
      "own car driving training chennai",
    ],
    whoFor: [
      "Absolute beginners who just got their LLR",
      "Learners who want a focused short-format course",
      "Drivers returning to the wheel after a long gap",
      "Anyone who prefers training on their own car",
    ],
    highlights: [
      "Door step pick-up & drop available",
      "Trained on your own car (manual or automatic)",
      "Friendly & professional trainers",
      "Safety-focused, structured curriculum",
      "Flexible 2-hour slots, Monday to Saturday",
    ],
    curriculum: [
      {
        title: "Basics of Car",
        description:
          "Controls, dashboard, mirror & seat setup, ignition routine and cockpit drill before every drive.",
      },
      {
        title: "Safety & Signals",
        description:
          "Indicators, hazard lights, hand signals, road signs and right-of-way at junctions.",
      },
      {
        title: "Handling Techniques",
        description:
          "Smooth clutch & accelerator coordination, gentle braking and gear shift discipline.",
      },
      {
        title: "Driving Methods",
        description:
          "Lane discipline, observation routine and the mirror-signal-manoeuvre method.",
      },
      {
        title: "Emergency Stop",
        description:
          "Controlled emergency braking practice — safe stopping distance and post-stop awareness.",
      },
      {
        title: "Flyover Driving",
        description:
          "Approach, lane choice, speed control and descent technique on Chennai flyovers.",
      },
      {
        title: "Push-Pull Steering",
        description:
          "Correct hand position and push-pull technique for safer, smoother steering control.",
      },
      {
        title: "Safe Distance Driving",
        description:
          "Maintaining safe following distance, the 3-second rule and reaction time in traffic.",
      },
      {
        title: "Narrow Street Driving",
        description:
          "Confidence on the narrow streets and lanes typical of Red Hills, Marambedu and Puzhal.",
      },
      {
        title: "Ramp Handling",
        description:
          "Apartment ramps and slope starts — handbrake technique and stall-free take-offs.",
      },
      {
        title: "Reverse Parking",
        description:
          "Slot identification, reference points and step-by-step reverse parking practice.",
      },
      {
        title: "Evening Driving",
        description:
          "Headlight use, glare management and judging distance in low-light conditions.",
      },
      {
        title: "Traffic & Crowd Handling",
        description:
          "Behaviour at signals, junctions and around pedestrians, two-wheelers and autos.",
      },
      {
        title: "Basic Car Maintenance",
        description:
          "Fluid checks, tyre pressure, fuel discipline and pre-drive inspection habits.",
      },
    ],
    benefits: [
      {
        title: "Door Step Service",
        description:
          "We pick you up and drop you back so your training fits your day.",
      },
      {
        title: "Own Car Training",
        description:
          "Learn on the exact vehicle you will drive every day — manual or automatic.",
      },
      {
        title: "Friendly Trainers",
        description:
          "Patient, professional coaches who teach at your pace without pressure.",
      },
      {
        title: "Safety-Focused",
        description:
          "Every session emphasises safe distance, signals and defensive habits.",
      },
    ],
    faqs: [
      {
        q: "How long is the Essentials Course?",
        a: "The Essentials Course is 10 hours, typically delivered as five 2-hour sessions on flexible Mon–Sat slots (6–8 AM, 10 AM–12 Noon, 3–5 PM or 6–8 PM).",
      },
      {
        q: "Do I train on my own car?",
        a: "Yes. Saritha Academy specialises in own-car training. Our trainer comes to you and coaches you on your own manual or automatic car.",
      },
      {
        q: "Is door step service really available?",
        a: "Yes — door step service is available across Red Hills, Marambedu, Puzhal, Madhavaram, Kolathur, Manali and surrounding areas in Chennai.",
      },
      {
        q: "What documents do I need to start?",
        a: "A valid Learner's Licence (LLR) or driving licence for the trainee, an ‘L’ sticker for the car, your car RC and insurance papers, and a mask are mandatory before the first session.",
      },
      {
        q: "Who is responsible if the car is damaged during training?",
        a: "Any damage during training is subject to the car's insurance claim. We strongly recommend keeping the RC and insurance up to date before sessions begin.",
      },
    ],
  },
  {
    slug: "pro-course",
    name: "Pro Course",
    title: "Pro Car Driving Course (20 Hours)",
    h1: "Pro Car Driving Course — 20 Hours",
    tagline:
      "A complete 20-hour advanced program — highway, steep roads, parallel parking and ground dynamics — for confident, all-road driving.",
    intro:
      "The Pro Course at Saritha Academy is our 20-hour advanced program for learners who want to drive anywhere with confidence — narrow streets, busy junctions, flyovers, highways and steep roads. We cover advanced driving methods, manoeuvring tricks, parallel and perpendicular parking, a dedicated ground dynamic class and detailed car maintenance. Trained on your own car with door step service. Mon–Sat in flexible 2-hour slots.",
    duration: "20 Hours",
    classes: "10 sessions × 2 hours (flexible)",
    price: "Call for fee",
    metaTitle:
      "Pro Car Driving Course (20 Hours) | Saritha Academy, Red Hills Chennai",
    metaDescription:
      "20-hour Pro car driving course at Saritha Academy, Red Hills, Chennai. Advanced driving, highway & steep road handling, parallel parking and ground dynamics. Door step service. Call +91 81222 72307.",
    keywords: [
      "20 hour car driving course chennai",
      "pro driving course red hills",
      "advanced driving classes chennai",
      "highway driving training chennai",
      "parallel parking classes chennai",
    ],
    whoFor: [
      "Learners who want complete, end-to-end car driving mastery",
      "Drivers nervous about highways, flyovers or steep roads",
      "Working professionals who need confident city + highway driving",
      "Anyone upgrading from basic driving to advanced manoeuvres",
    ],
    highlights: [
      "Full 20-hour curriculum across 10 structured sessions",
      "Door step service for every session",
      "Highway, flyover and steep-road driving included",
      "Parallel + perpendicular parking practice",
      "Dedicated ground dynamic class & maintenance walkthrough",
    ],
    curriculum: [
      {
        title: "Complete Car Basics",
        description:
          "Deep walkthrough of controls, dashboard symbols, cockpit drill and pre-drive checks.",
      },
      {
        title: "Advanced Driving Methods",
        description:
          "Defensive driving, anticipation, lane discipline and smooth gear-throttle coordination.",
      },
      {
        title: "Maneuvering Tricks",
        description:
          "Tight U-turns, three-point turns and confident manoeuvring in tight spaces.",
      },
      {
        title: "Emergency Stop",
        description:
          "Controlled high-speed braking, ABS feel and safe recovery after sudden stops.",
      },
      {
        title: "Flyover & Highway Driving",
        description:
          "Merging, lane changes, overtaking and speed management on Chennai flyovers and highways.",
      },
      {
        title: "Steep Road Driving",
        description:
          "Uphill starts, downhill control, engine braking and handbrake technique on gradients.",
      },
      {
        title: "Reverse Driving",
        description:
          "Long reverses, kerb-side reversing and using mirrors to control direction accurately.",
      },
      {
        title: "Parallel & Perpendicular Parking",
        description:
          "Step-by-step reference-based parking — both parallel and perpendicular slots.",
      },
      {
        title: "City Driving",
        description:
          "Signals, junctions, T-junctions, roundabouts and busy Chennai arterial roads.",
      },
      {
        title: "Traffic Handling",
        description:
          "Decision making in dense traffic, pedestrian zones and around two-wheelers and autos.",
      },
      {
        title: "Ground Dynamic Class",
        description:
          "A dedicated session covering vehicle dynamics, weight transfer and grip in turns.",
      },
      {
        title: "Detailed Maintenance Information",
        description:
          "Fluids, tyres, brakes, battery, warning lights and a basic troubleshooting checklist.",
      },
    ],
    benefits: [
      {
        title: "All-Road Confidence",
        description:
          "From narrow streets to highways — trained for every type of Chennai road.",
      },
      {
        title: "Advanced Parking",
        description:
          "Master parallel and perpendicular parking with reference-based techniques.",
      },
      {
        title: "Door Step Service",
        description:
          "Pick-up and drop included so your 10 sessions fit your routine.",
      },
      {
        title: "Safety-Focused Method",
        description:
          "Defensive driving, safe distances and emergency-stop drills built in.",
      },
    ],
    faqs: [
      {
        q: "How long is the Pro Course?",
        a: "The Pro Course is 20 hours, typically delivered as ten 2-hour sessions on flexible Mon–Sat slots (6–8 AM, 10 AM–12 Noon, 3–5 PM or 6–8 PM).",
      },
      {
        q: "What is covered beyond the Essentials Course?",
        a: "The Pro Course adds advanced driving methods, manoeuvring tricks, highway & steep-road driving, parallel and perpendicular parking, a dedicated ground dynamic class and detailed car maintenance.",
      },
      {
        q: "Is the training on my own car?",
        a: "Yes. All Saritha Academy training is on your own car. Make sure your car RC and insurance are valid before sessions begin.",
      },
      {
        q: "Is door step service available for the Pro Course?",
        a: "Yes — door step service is available for both Essentials and Pro courses across Red Hills, Marambedu, Puzhal, Madhavaram, Kolathur, Manali and surrounding Chennai areas.",
      },
      {
        q: "What should I keep in the car during training?",
        a: "Mandatory: LLR/DL, mask, ‘L’ sticker, car RC and insurance. Recommended: umbrella, dustbin, sanitizer, two soft cloths, first aid kit, water bottle, tissue paper and torchlight.",
      },
    ],
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);
