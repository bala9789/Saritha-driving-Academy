/**
 * Saritha Academy — Student testimonials
 * Sample reviews. Replace with verified student feedback over time.
 */

export type Testimonial = {
  name: string;
  role: string;
  location: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Priya Ramesh",
    role: "Software Engineer",
    location: "Red Hills, Chennai",
    rating: 5,
    quote:
      "The door step service was a huge help — the trainer came to my home and taught me on my own car. Friendly, patient and very safety-focused. I finished the 10-hour Essentials Course feeling confident in Chennai traffic.",
    initials: "PR",
  },
  {
    name: "Arun Kumar",
    role: "Working Professional",
    location: "Marambedu, Chennai",
    rating: 5,
    quote:
      "Took the 20-hour Pro Course at Saritha Academy. The flyover, highway and steep-road sessions made a real difference. The ground dynamic class was unique — wish more schools taught it.",
    initials: "AK",
  },
  {
    name: "Lakshmi Sundaram",
    role: "Homemaker",
    location: "Puzhal, Chennai",
    rating: 5,
    quote:
      "I was very nervous at first, but the trainer at Saritha Academy was so patient and friendly. Trained on my own car, focused on safety and basic maintenance. Now I drive my kids to school every day.",
    initials: "LS",
  },
];
