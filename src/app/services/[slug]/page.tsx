import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import FAQAccordion from "@/components/sections/FAQAccordion";
import CTABanner from "@/components/sections/CTABanner";
import BookingForm from "@/components/sections/BookingForm";
import AnswerBlock from "@/components/sections/AnswerBlock";
import JsonLd from "@/components/seo/JsonLd";
import {
  breadcrumbSchema,
  serviceSchema,
  webPageSchema,
  faqSchema,
} from "@/lib/schema";
import { services, getServiceBySlug } from "@/config/services";
import { site } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { CheckIcon, ArrowRightIcon, PhoneIcon } from "@/components/ui/Icons";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) return {};
  return buildMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}`,
    keywords: s.keywords,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: s.name, href: `/services/${s.slug}` },
  ];

  const related = services.filter((x) => x.slug !== s.slug).slice(0, 4);

  return (
    <>
      <Breadcrumbs items={crumbs} />

      {/* Hero */}
      <section className="bg-brand-black text-white py-14 md:py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(225,29,42,0.6), transparent 50%)",
          }}
        />
        <div className="container-x relative grid gap-10 lg:grid-cols-[1.4fr,1fr] lg:items-start">
          <div>
            <span className="chip !bg-white/10 !text-brand-redLight">
              {s.duration} · {s.classes}
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-extrabold mt-4 leading-tight">
              {s.h1}
            </h1>
            <p className="mt-4 text-lg text-slate-300 max-w-2xl">{s.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/booking" className="btn-primary">
                Book This Course →
              </Link>
              <a
                href={`tel:${site.phone}`}
                className="btn !bg-white !text-brand-black"
              >
                <PhoneIcon className="h-5 w-5" /> {site.phoneDisplay}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-sm">
              <Pill>✓ Door Step Service</Pill>
              <Pill>✓ Own Car Training</Pill>
              <Pill>✓ Friendly Trainers</Pill>
              <Pill>✓ Safety-Focused</Pill>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 text-brand-black shadow-2xl">
            <BookingForm compact />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1.5fr,1fr]">
          <div className="prose-brand max-w-none">
            <h2>About {s.name} at Saritha Academy</h2>
            <p>{s.intro}</p>

            <h3>Who is this course for?</h3>
            <ul>
              {s.whoFor.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>

            <h3>What you get</h3>
            <ul>
              {s.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <aside className="rounded-2xl bg-brand-cream p-6 h-fit sticky top-24">
            <h3 className="font-display text-xl font-bold">
              Course at a Glance
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <Row label="Duration" value={s.duration} />
              <Row label="Sessions" value={s.classes} />
              <Row label="Service" value="Door step pick-up & drop" />
              <Row label="Languages" value="Tamil, English, Hindi, Telugu" />
              <Row label="Training Car" value="Your own car (manual / AMT)" />
              <Row label="Trainers" value="Friendly & professional" />
              <Row
                label="Branch"
                value="No.1, Jaya Durga Nagar, Sothupakkam Rd, Red Hills, Chennai 600052"
              />
            </dl>
            <Link href="/booking" className="btn-primary mt-5 w-full">
              Enroll Now
            </Link>
          </aside>
        </div>
      </section>

      {/* Curriculum */}
      <section className="section bg-brand-cream">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="h-eyebrow">Curriculum</span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold">
              Day-by-Day Training Plan
            </h2>
            <p className="mt-3 text-slate-600">
              Every session builds on the last — by the end you’ll be a
              confident, road-ready driver.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {s.curriculum.map((c, i) => (
              <div key={c.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-brand-red text-white font-bold text-sm">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-brand-black">
                      {c.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {c.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="h-eyebrow">Benefits</span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold">
              Why this course works
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-slate-200 p-5"
              >
                <CheckIcon className="h-6 w-6 text-brand-red" />
                <h3 className="mt-3 font-semibold">{b.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnswerBlock
        question={`How do I book ${s.name} at Saritha Academy?`}
        answer={`Call ${site.phoneDisplay}, WhatsApp the same number, or fill the booking form on this page. We offer door step service across Red Hills, Marambedu, Puzhal, Madhavaram, Kolathur and Manali.`}
        bullets={[
          `Course duration: ${s.duration} (${s.classes})`,
          "Door step service available",
          "Trained on your own car — manual or automatic",
          "Friendly, professional trainers · safety-focused method",
        ]}
      />

      <FAQAccordion faqs={s.faqs} title={`${s.name} — FAQs`} />

      {/* Related */}
      <section className="section bg-white">
        <div className="container-x">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold">
            Related Driving Courses
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="group rounded-2xl border border-slate-200 p-5 hover:border-brand-red hover:shadow-card transition"
              >
                <h3 className="font-semibold">{r.name}</h3>
                <p className="mt-1 text-xs text-slate-500">
                  {r.duration} · {r.price}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-red">
                  View course <ArrowRightIcon className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner title={`Start ${s.name} — Door Step Service Available`} />

      <JsonLd
        data={[
          serviceSchema(s),
          webPageSchema({
            name: s.metaTitle,
            description: s.metaDescription,
            path: `/services/${s.slug}`,
          }),
          breadcrumbSchema(crumbs),
          faqSchema(s.faqs),
        ]}
      />
    </>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
      {children}
    </span>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-semibold text-brand-black text-right">{value}</dd>
    </div>
  );
}
