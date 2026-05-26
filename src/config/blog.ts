export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string; // ISO
  readMinutes: number;
  cover: string;
  content: string; // markdown-lite — split by \n\n
  tags: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "essentials-vs-pro-course-saritha-academy",
    title:
      "Essentials vs Pro Course — Which Saritha Academy Program is Right For You?",
    excerpt:
      "A clear, side-by-side comparison of the 10-hour Essentials Course and the 20-hour Pro Course at Saritha Academy, Red Hills, Chennai.",
    category: "Course Guide",
    author: "Saritha Academy Team",
    date: "2026-01-12",
    readMinutes: 6,
    cover: "/blog/essentials-vs-pro.jpg",
    tags: ["essentials course", "pro course", "saritha academy"],
    content: `Choosing the right driving program can feel overwhelming. At Saritha Academy we keep it simple — two structured courses, both with door step service, own car training and safety-focused learning.\n\n## The Essentials Course (10 Hours)\nFive 2-hour sessions covering basics of car, safety & signals, handling, driving methods, emergency stop, flyover driving, push-pull steering, safe distance, narrow street driving, ramp handling, reverse parking, evening driving, traffic and basic car maintenance.\n\n## The Pro Course (20 Hours)\nTen 2-hour sessions that go further — advanced driving methods, manoeuvring tricks, highway and steep-road driving, parallel and perpendicular parking, city driving, traffic handling, a dedicated ground dynamic class and detailed maintenance information.\n\n## Which Should You Pick?\nIf you are an absolute beginner who wants a focused, safe start, the Essentials Course is enough. If you want complete confidence on every road type — highways, flyovers, steep roads and tight parking — go with the Pro Course.\n\n## What Both Courses Include\n- Door step service\n- Own car training (manual or automatic)\n- Friendly and professional trainers\n- Safety-focused method\n- Mon–Sat 2-hour slots (6–8 AM, 10 AM–12 Noon, 3–5 PM, 6–8 PM)`,
  },
  {
    slug: "mandatory-requirements-before-driving-class",
    title: "Mandatory Requirements Before Your First Driving Class",
    excerpt:
      "A quick checklist of everything you need ready before your first session at Saritha Academy — LLR, ‘L’ sticker, RC, insurance and more.",
    category: "Getting Started",
    author: "Saritha Academy Team",
    date: "2026-02-04",
    readMinutes: 4,
    cover: "/blog/mandatory-requirements.jpg",
    tags: ["mandatory", "checklist", "first class"],
    content: `Before your first session at Saritha Academy, please keep these mandatory items ready.\n\n- License or LLR for the trainee\n- Mask\n- ‘L’ Sticker on the car\n- Car RC and Insurance papers\n\nAny damage during training is subject to the car's insurance claim, so please make sure your RC and insurance are valid and up to date.\n\n## Why Each One Matters\nLLR/DL is a legal requirement for anyone learning to drive on Indian roads. The ‘L’ sticker signals to other drivers that a learner is at the wheel — they slow down and give space. Valid RC and insurance protect you in the unlikely event of any incident during training.`,
  },
  {
    slug: "recommended-items-inside-car-saritha",
    title: "8 Items We Recommend Keeping Inside Your Car",
    excerpt:
      "A practical kit for every driver — from a soft cloth and tissue paper to a first aid kit and torchlight. Small things, big convenience.",
    category: "Car Care",
    author: "Saritha Academy Team",
    date: "2026-02-22",
    readMinutes: 4,
    cover: "/blog/car-essentials.jpg",
    tags: ["car essentials", "checklist"],
    content: `A well-kept car makes every drive easier. Here is what we recommend you keep inside.\n\n- Umbrella\n- Dustbin\n- Sanitizer\n- Soft Cloth (2 Nos)\n- First Aid Kit\n- Water Bottle\n- Tissue Paper\n- Torchlight\n\nNone of these cost much, and they save you on rainy days, long drives and unexpected stops. Add them once and forget about them.`,
  },
  {
    slug: "door-step-driving-service-red-hills",
    title: "Door Step Driving Service in Red Hills — How It Works",
    excerpt:
      "Door step service at Saritha Academy means your trainer comes to you. Here is exactly how the pick-up, training and drop-back process works.",
    category: "Service",
    author: "Saritha Academy Team",
    date: "2026-03-08",
    readMinutes: 5,
    cover: "/blog/doorstep.jpg",
    tags: ["door step", "red hills", "service"],
    content: `One of the most-asked questions at Saritha Academy is, "Do you really come to my house?" Yes — door step service is available across Red Hills, Marambedu, Puzhal, Madhavaram, Kolathur and Manali.\n\n## How It Works\n1. You book a slot (call or WhatsApp +91 81222 72307).\n2. Our trainer reaches your location at the agreed time.\n3. You train on your own car in your familiar neighbourhood.\n4. Trainer returns the car to you after the session.\n\n## Why It Works So Well\nLearning on the roads you actually use every day — the route to your office, your kids' school, the local market — makes the training stick. You build confidence in real conditions, not on an isolated training ground.`,
  },
  {
    slug: "training-timings-saritha-academy",
    title: "Our Training Timings — Mon to Sat, Four 2-Hour Slots",
    excerpt:
      "Why we keep training to four focused 2-hour slots from Monday to Saturday — and how to pick the slot that suits you best.",
    category: "Schedule",
    author: "Saritha Academy Team",
    date: "2026-03-29",
    readMinutes: 3,
    cover: "/blog/timings.jpg",
    tags: ["timings", "schedule"],
    content: `Saritha Academy runs four 2-hour slots, Monday to Saturday. Sunday is closed.\n\n- 6:00 AM – 8:00 AM (early morning, light traffic — great for beginners)\n- 10:00 AM – 12:00 Noon (mid-day, normal flow — great for general practice)\n- 3:00 PM – 5:00 PM (afternoon, school zones — great for crowd handling)\n- 6:00 PM – 8:00 PM (evening, headlight conditions — great for evening driving practice)\n\nA 2-hour block is long enough to make real progress and short enough to stay fully focused. Pick a consistent slot if you can — repetition at the same time of day accelerates learning.`,
  },
];

export const getPostBySlug = (slug: string) =>
  blogPosts.find((p) => p.slug === slug);
