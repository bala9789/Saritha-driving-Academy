import type { Metadata } from "next";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import FAQAccordion from "@/components/sections/FAQAccordion";
import CTABanner from "@/components/sections/CTABanner";
import { buildMetadata } from "@/lib/seo";
import { homeFaqs } from "@/config/faqs";
import { services } from "@/config/services";

const allFaqs = [...homeFaqs, ...services.flatMap((s) => s.faqs).slice(0, 15)];

export const metadata: Metadata = buildMetadata({
  title: "Driving School FAQs in Chennai | Saritha Academy",
  description:
    "Answers to common questions about driving classes at Saritha Academy, Red Hills — timings, door step service, courses, mandatory requirements and more.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq" },
        ]}
      />
      <section className="bg-brand-black text-white py-12 md:py-16">
        <div className="container-x">
          <span className="h-eyebrow !text-brand-redLight">FAQ</span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold">
            All Your Driving School Questions Answered
          </h1>
        </div>
      </section>
      <FAQAccordion faqs={allFaqs} title="Most Asked Questions" />
      <CTABanner />
    </>
  );
}
