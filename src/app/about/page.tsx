import type { Metadata } from "next";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import CTABanner from "@/components/sections/CTABanner";
import MapEmbed from "@/components/sections/MapEmbed";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { UsersIcon, AwardIcon, ShieldIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildMetadata({
  title: `About Saritha Academy | Driving School in Red Hills, Chennai`,
  description:
    "Founded in 2015, Saritha Academy is a trusted driving school at Red Hills, Chennai. Door step service, own car training, friendly & professional trainers and a safety-focused learning method.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
      />
      <section className="bg-brand-black text-white py-14 md:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <span className="h-eyebrow !text-brand-redLight">Our Story</span>
            <h1 className="font-display text-4xl md:text-5xl font-extrabold leading-tight">
              A decade of building{" "}
              <span className="text-brand-red">confident Chennai drivers</span>
            </h1>
            <p className="mt-4 text-slate-300 max-w-xl">
              Saritha Academy was founded in {site.founded} with one simple
              mission — to make safe, confident driving accessible to every
              learner across Red Hills and North Chennai, on their own car.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: UsersIcon, k: "Friendly", v: "Professional Trainers" },
              { icon: AwardIcon, k: "10+", v: "Years of Experience" },
              { icon: ShieldIcon, k: "Safety", v: "Focused Learning" },
            ].map(({ icon: Icon, k, v }) => (
              <div
                key={k}
                className="rounded-2xl bg-white/5 p-5 text-center backdrop-blur"
              >
                <Icon className="mx-auto h-7 w-7 text-brand-redLight" />
                <p className="mt-3 font-display text-2xl font-extrabold">{k}</p>
                <p className="text-xs text-slate-400">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div className="prose-brand">
            <h2>Our Mission</h2>
            <p>
              Driving is a life skill — not just a license on paper. Our mission
              is to produce drivers who are safe, confident and ready for real
              Chennai roads — from narrow Red Hills lanes to busy junctions and
              highways.
            </p>
            <h2>Our Method</h2>
            <p>
              We follow two structured programs — a 10-hour Essentials Course
              and a 20-hour Pro Course. Sessions are delivered on your own car
              with our friendly, professional trainers using a safety-focused
              method, and door step service is available.
            </p>
            <h2>Our Team</h2>
            <p>
              Our trainers are friendly and professional, with a strong focus on
              safe distance, signals, defensive driving and structured handling
              techniques on every session.
            </p>
          </div>
          <div className="rounded-2xl bg-brand-cream p-8">
            <h3 className="font-display text-xl font-bold">Core Values</h3>
            <ul className="mt-4 space-y-4 text-sm">
              {[
                {
                  t: "Safety First",
                  d: "Safe distance, signals, emergency stops and defensive habits in every session.",
                },
                {
                  t: "Patience Always",
                  d: "No shouting, no rushing — we move at the learner’s pace.",
                },
                {
                  t: "Honest Pricing",
                  d: "Two clear course options. No hidden fees, no surprises.",
                },
                {
                  t: "Door Step Friendly",
                  d: "We come to you so learning fits your schedule and your neighbourhood.",
                },
              ].map((v) => (
                <li key={v.t}>
                  <p className="font-semibold">{v.t}</p>
                  <p className="text-slate-600">{v.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <MapEmbed />
      <CTABanner />
    </>
  );
}
