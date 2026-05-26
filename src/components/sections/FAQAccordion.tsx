"use client";

import { useState } from "react";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";
import { ChevronDownIcon } from "@/components/ui/Icons";

type FAQ = { q: string; a: string };

export default function FAQAccordion({
  faqs,
  title = "Frequently Asked Questions",
  subtitle,
  includeSchema = true,
}: {
  faqs: FAQ[];
  title?: string;
  subtitle?: string;
  includeSchema?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section bg-brand-cream">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center mb-10">
          <span className="h-eyebrow">FAQ</span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold">
            {title}
          </h2>
          {subtitle ? <p className="mt-3 text-slate-600">{subtitle}</p> : null}
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`rounded-2xl border bg-white transition ${
                  isOpen ? "border-brand-red shadow-card" : "border-slate-200"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-semibold text-brand-black">{f.q}</span>
                  <ChevronDownIcon
                    className={`h-5 w-5 flex-shrink-0 text-brand-red transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen ? (
                  <div className="px-5 pb-5 pt-0 text-slate-700 leading-relaxed">
                    {f.a}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      {includeSchema ? <JsonLd data={faqSchema(faqs)} /> : null}
    </section>
  );
}
