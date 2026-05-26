import type { Metadata } from "next";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import BookingForm from "@/components/sections/BookingForm";
import MapEmbed from "@/components/sections/MapEmbed";
import CTABanner from "@/components/sections/CTABanner";
import { buildMetadata } from "@/lib/seo";
import { CheckIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildMetadata({
  title: "Book a Driving Class | Saritha Academy, Red Hills Chennai",
  description:
    "Book your driving class at Saritha Academy, Red Hills. Door step service, own car training, friendly professional trainers — Essentials (10 hr) or Pro (20 hr) course in flexible 2-hour slots Mon–Sat.",
  path: "/booking",
});

export default function BookingPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Book a Class", href: "/booking" },
        ]}
      />
      <section className="bg-brand-red text-white py-14 md:py-20">
        <div className="container-x">
          <span className="chip !bg-white/15 !text-white">
            Door Step Service · Own Car Training
          </span>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-extrabold">
            Book Your Driving Class
          </h1>
          <p className="mt-4 max-w-2xl text-white/90">
            Pick a date, a course (Essentials 10 hr or Pro 20 hr) and a slot.
            Our team confirms on WhatsApp or call.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr,1.2fr]">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold">
              What you’ll get on Day 1
            </h2>
            <ul className="mt-5 space-y-3 text-slate-700">
              {[
                "Cockpit drill — sitting posture, mirrors, controls explained",
                "First engine start with full trainer support",
                "Slow-speed practice on a quiet stretch near you",
                "Personalised plan for your Essentials or Pro course",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-brand-red text-white">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl bg-brand-cream p-6">
              <p className="text-sm font-semibold text-brand-red">Quick info</p>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                <li>· Slot duration: 2 hours</li>
                <li>· Door step service available</li>
                <li>· Friendly, professional trainers</li>
                <li>· Train on your own manual or automatic car</li>
                <li>
                  · Branch: No.1, Jaya Durga Nagar, Sothupakkam Rd, Red Hills,
                  Chennai 600052
                </li>
              </ul>
            </div>
          </div>
          <BookingForm />
        </div>
      </section>

      <MapEmbed heading={false} />
      <CTABanner />
    </>
  );
}
