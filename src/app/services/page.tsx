import type { Metadata } from "next";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import ServicesGrid from "@/components/sections/ServicesGrid";
import CTABanner from "@/components/sections/CTABanner";
import FAQAccordion from "@/components/sections/FAQAccordion";
import { buildMetadata } from "@/lib/seo";
import { homeFaqs } from "@/config/faqs";
import { site } from "@/config/site";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: `Driving Courses in Chennai | ${site.name}`,
  description:
    "Two structured driving courses at Saritha Academy, Red Hills, Chennai — 10-hour Essentials Course and 20-hour Pro Course. Door step service and own car training included.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ]}
      />
      <section className="bg-brand-black text-white py-12 md:py-16">
        <div className="container-x">
          <span className="h-eyebrow !text-brand-redLight">
            Our Driving Courses
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold">
            Two Structured Courses at{" "}
            <span className="text-brand-red">Saritha Academy</span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Pick the 10-hour Essentials Course for a focused beginner program,
            or the 20-hour Pro Course for complete mastery of city, highway,
            steep roads and advanced parking.
          </p>
        </div>
      </section>
      <ServicesGrid />
      <FAQAccordion faqs={homeFaqs.slice(0, 6)} />
      <CTABanner />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ])}
      />
    </>
  );
}
