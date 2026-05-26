import {
  ShieldIcon,
  UsersIcon,
  AwardIcon,
  CarIcon,
  ClockIcon,
  CheckIcon,
} from "@/components/ui/Icons";

const reasons = [
  {
    icon: CarIcon,
    title: "Door Step Service Available",
    text: "Our trainer comes to your home or office — train without travelling. Available across Red Hills, Marambedu, Puzhal, Madhavaram and surrounding areas.",
  },
  {
    icon: AwardIcon,
    title: "Own Car Training Available",
    text: "Learn on the exact car you drive every day. Manual or automatic — any make or model is welcome.",
  },
  {
    icon: UsersIcon,
    title: "Friendly & Professional Trainers",
    text: "Patient, professional coaches who explain calmly and adapt to your pace — no shouting, no shortcuts.",
  },
  {
    icon: ShieldIcon,
    title: "Safety-Focused Learning",
    text: "Every session emphasises safe distance, signals, emergency stops and defensive driving habits.",
  },
  {
    icon: ClockIcon,
    title: "Flexible Daily Slots",
    text: "Open Mon–Sun, 6 AM – 8 PM (including Sunday). Pick a 2-hour window that fits your routine.",
  },
  {
    icon: CheckIcon,
    title: "Two Structured Courses",
    text: "10-hour Essentials and 20-hour Pro programs covering basics, parking, highway, steep roads and maintenance.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section bg-brand-cream">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr,1.4fr] lg:items-start">
          <div>
            <span className="h-eyebrow">Why Saritha Academy</span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
              The most-trusted{" "}
              <span className="text-brand-red">driving school</span> in <br />{" "}
              Red Hills, Chennai
            </h2>
            <p className="mt-4 text-slate-600">
              For over a decade we’ve coached learners across Red Hills,
              Marambedu, Puzhal, Madhavaram and Kolathur — on their own cars, on
              the roads they actually use every day. Here’s why students choose
              Saritha Academy first.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-700">
              {[
                "Door Step Service Available",
                "Own Car Training Available",
                "Friendly & Professional Trainers",
                "Safety-Focused Learning",
              ].map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-red text-white">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl bg-white p-6 shadow-sm hover:shadow-card transition"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-red/10 text-brand-red">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-semibold text-brand-black">{title}</h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
