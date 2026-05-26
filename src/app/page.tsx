import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import FAQAccordion from "@/components/sections/FAQAccordion";
import MapEmbed from "@/components/sections/MapEmbed";
import CTABanner from "@/components/sections/CTABanner";
import AnswerBlock from "@/components/sections/AnswerBlock";
import BookingForm from "@/components/sections/BookingForm";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { homeFaqs } from "@/config/faqs";
import { site } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Best Driving School in Red Hills, Chennai | ${site.name}`,
  description:
    "Saritha Academy — a trusted driving school in Red Hills, Chennai. Door step service, own car training, friendly & professional trainers and safety-focused learning. 10-hour Essentials and 20-hour Pro courses. Call +91 81222 72307.",
  path: "/",
  keywords: [
    "driving school in chennai",
    "driving school red hills",
    "door step driving classes chennai",
    "own car driving training chennai",
    "saritha academy red hills",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />

      <AnswerBlock
        question="Which is the best driving school in Red Hills, Chennai?"
        answer="Saritha Academy is a leading driving school in Red Hills, Chennai. We offer door step service, own car training, friendly & professional trainers and a safety-focused learning method — with 10-hour Essentials and 20-hour Pro courses across four daily 2-hour slots, Mon to Sat."
        bullets={[
          "Door Step Service Available",
          "Own Car Training Available (manual or automatic)",
          "Friendly & Professional Trainers",
          "Safety-Focused Learning method",
          "Branch: No.1, Jaya Durga Nagar, Sothupakkam Rd, Red Hills, Chennai 600052",
        ]}
      />

      <ServicesGrid limit={6} />

      <WhyChooseUs />

      <Testimonials />

      <section className="section bg-brand-black text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 50%, rgba(225,29,42,0.5), transparent 50%)",
          }}
        />
        <div className="container-x relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="h-eyebrow !text-brand-redLight">
              Book Your Class
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
              Book a <span className="text-brand-redLight">driving class</span>{" "}
              in 60 seconds
            </h2>
            <p className="mt-4 text-slate-300 max-w-xl">
              Fill the form on the right — our team will call or WhatsApp you to
              confirm your session at our Red Hills branch (or door step
              pick-up).
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-200">
              {[
                "Door step service available",
                "Choose Essentials (10 hr) or Pro (20 hr) course",
                "Train on your own manual or automatic car",
                "Friendly, professional trainers · safety-focused method",
              ].map((b) => (
                <li key={b}>✓ {b}</li>
              ))}
            </ul>
          </div>
          <div>
            <BookingForm />
          </div>
        </div>
      </section>

      <MapEmbed />

      <FAQAccordion
        faqs={homeFaqs}
        title="Driving School in Chennai — FAQs"
        subtitle="Real questions our team is asked every week. Got more? Just WhatsApp us!"
      />

      <CTABanner />

      <JsonLd
        data={[
          webPageSchema({
            name: `Best Driving School in Red Hills, Chennai | ${site.name}`,
            description: site.description,
            path: "/",
          }),
          breadcrumbSchema([{ name: "Home", href: "/" }]),
        ]}
      />
    </>
  );
}
