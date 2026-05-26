import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import AnswerBlock from "@/components/sections/AnswerBlock";
import FAQAccordion from "@/components/sections/FAQAccordion";
import CTABanner from "@/components/sections/CTABanner";
import BookingForm from "@/components/sections/BookingForm";
import JsonLd from "@/components/seo/JsonLd";
import {
  breadcrumbSchema,
  webPageSchema,
  faqSchema,
  locationServiceSchema,
} from "@/lib/schema";
import { locations, getLocationBySlug } from "@/config/locations";
import { services } from "@/config/services";
import { site } from "@/config/site";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import {
  CheckIcon,
  ArrowRightIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
} from "@/components/ui/Icons";

export async function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const l = getLocationBySlug(slug);
  if (!l) return {};
  const meta = buildMetadata({
    title: l.metaTitle,
    description: l.metaDescription,
    path: `/locations/${l.slug}`,
    keywords: l.keywords,
  });
  return {
    ...meta,
    other: {
      "geo.region": "IN-TN",
      "geo.placename": l.displayName,
      "geo.position": `${l.geo.lat};${l.geo.lng}`,
      ICBM: `${l.geo.lat}, ${l.geo.lng}`,
    },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const l = getLocationBySlug(slug);
  if (!l) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Our Branch", href: "/locations" },
    { name: l.name, href: `/locations/${l.slug}` },
  ];

  const topServices = services.slice(0, 4);
  const rto = l.rtoDetails;

  return (
    <>
      <Breadcrumbs items={crumbs} />

      {/* Hero */}
      <section className="section bg-brand-cream pt-6">
        <div className="container-x grid gap-10 lg:grid-cols-[1.4fr,1fr] lg:items-center">
          <div>
            <span className="h-eyebrow">
              <MapPinIcon className="inline h-3.5 w-3.5 -mt-0.5 mr-1" />
              {l.region} · {l.pincode} · Single Branch
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-extrabold leading-tight">
              {l.h1}
            </h1>
            <p className="mt-4 text-slate-700 text-lg">{l.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${site.phone}`} className="btn-primary">
                <PhoneIcon className="h-4 w-4" /> Call {site.phoneDisplay}
              </a>
              <Link href="/booking" className="btn-outline">
                Book a Class <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a href="#rto" className="btn-outline">
                RTO &amp; Requirements
              </a>
            </div>
            <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div>
                <dt className="text-slate-500">Pincode</dt>
                <dd className="font-semibold text-brand-black">{l.pincode}</dd>
              </div>
              <div>
                <dt className="text-slate-500">RTO</dt>
                <dd className="font-semibold text-brand-black">{l.rto}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Established</dt>
                <dd className="font-semibold text-brand-black">2015</dd>
              </div>
              <div>
                <dt className="text-slate-500">Status</dt>
                <dd className="font-semibold text-brand-black">
                  <ClockIcon className="inline h-3.5 w-3.5 -mt-0.5 mr-1" />
                  Open Today
                </dd>
              </div>
            </dl>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-card border border-slate-200 bg-white">
            <iframe
              title={`Map of Saritha Academy ${l.displayName}`}
              src={site.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-72 md:h-80"
            />
          </div>
        </div>
      </section>

      {/* AEO Answer Block */}
      <AnswerBlock
        question={`Which is the best driving school in ${l.displayName}?`}
        answer={l.quickAnswer}
        bullets={l.highlights}
      />

      {/* Branch details + landmarks */}
      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <span className="h-eyebrow">Branch Details</span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold mt-2">
              Visit our <span className="text-brand-red">{l.name}</span> branch
            </h2>
            <p className="mt-3 text-slate-600">
              Walk in any day for a free consultation. Our team will explain the
              course, RTO process, fees and timings — no pressure, no fine
              print.
            </p>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-brand-red/10 text-brand-red">
                  <MapPinIcon className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-semibold text-brand-black">Address</div>
                  <div className="text-slate-600">{l.branchAddress}</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-brand-red/10 text-brand-red">
                  <ClockIcon className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-semibold text-brand-black">Hours</div>
                  <div className="text-slate-600">{l.branchHours}</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-brand-red/10 text-brand-red">
                  <PhoneIcon className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-semibold text-brand-black">Phone</div>
                  <a
                    href={`tel:${site.phone}`}
                    className="text-brand-red hover:underline"
                  >
                    {site.phoneDisplay}
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <span className="h-eyebrow">Coverage</span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold mt-2">
              Landmarks &amp; nearby areas
            </h2>
            <p className="mt-3 text-slate-600">
              Our trainers know every junction and signal in and around {l.name}
              , so your training routes mirror the roads you drive daily.
            </p>

            <div className="mt-6">
              <h3 className="font-semibold text-brand-black text-sm uppercase tracking-wide">
                Key Landmarks
              </h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {l.landmarks.map((lm) => (
                  <li
                    key={lm}
                    className="rounded-full bg-brand-cream px-3 py-1 text-xs font-medium text-brand-black"
                  >
                    {lm}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold text-brand-black text-sm uppercase tracking-wide">
                Nearby Areas We Welcome
              </h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {l.nearby.map((n) => (
                  <li
                    key={n}
                    className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-700"
                  >
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RTO & Licence Information */}
      <section id="rto" className="section bg-brand-cream">
        <div className="container-x">
          <div className="max-w-3xl">
            <span className="h-eyebrow">RTO &amp; Licence Information</span>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold mt-2">
              Your nearest RTO:{" "}
              <span className="text-brand-red">{rto.primary}</span>
            </h2>
            <p className="mt-4 text-slate-700">{rto.summary}</p>
          </div>

          {/* RTO offices */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {rto.offices.map((o) => (
              <div
                key={o.code}
                className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200"
              >
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                    {o.code}
                  </div>
                  <div className="text-xs text-slate-500">
                    ~{o.distanceKm} km from branch
                  </div>
                </div>
                <h3 className="mt-2 font-display font-bold text-lg">
                  {o.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{o.address}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {o.services.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <CheckIcon className="h-4 w-4 mt-0.5 flex-shrink-0 text-brand-red" />
                      <span className="text-slate-700">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Mandatory Requirements */}
          <div className="mt-10 grid gap-5 md:grid-cols-1">
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
              <h3 className="font-display font-bold text-lg">
                Mandatory Requirements
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Required before any session begins
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                {rto.documents.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <CheckIcon className="h-4 w-4 mt-0.5 flex-shrink-0 text-brand-red" />
                    <span className="text-slate-700">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Test track + Saritha assistance */}
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
              <h3 className="font-display font-bold text-lg">
                RTO Driving Test Track
              </h3>
              <p className="mt-2 text-sm font-semibold text-brand-black">
                {rto.testTrack.name}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {rto.testTrack.address}
              </p>
              <div className="mt-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Test components
                </div>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {rto.testTrack.components.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckIcon className="h-4 w-4 mt-0.5 flex-shrink-0 text-brand-red" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-brand-black text-white p-6 shadow-card relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 90% 10%, rgba(225,29,42,0.55), transparent 55%)",
                }}
              />
              <div className="relative">
                <span className="h-eyebrow !text-brand-redLight">
                  How We Help
                </span>
                <h3 className="font-display font-bold text-xl mt-2">
                  Saritha Academy training support
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Door step pick-up, own car training and a safety-focused
                  method — we make learning as convenient as possible.
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {rto.assistance.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <CheckIcon className="h-4 w-4 mt-0.5 flex-shrink-0 text-brand-redLight" />
                      <span className="text-slate-100">{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services available */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="h-eyebrow">Available at this branch</span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold">
              Driving courses in{" "}
              <span className="text-brand-red">{l.displayName}</span>
            </h2>
            <p className="mt-3 text-slate-600">
              Both Saritha Academy courses run from this branch — with door step
              service across {l.name} and the surrounding neighbourhoods.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-2xl bg-white p-5 shadow-sm hover:shadow-card transition border border-slate-200"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                  {s.duration}
                </div>
                <h3 className="mt-2 font-display font-bold text-base">
                  {s.name}
                </h3>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                  {s.tagline}
                </p>
                <div className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-red">
                  Enquire <ArrowRightIcon className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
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
              Book at our branch
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
              Book a class at our{" "}
              <span className="text-brand-redLight">{l.name} branch</span>
            </h2>
            <p className="mt-4 text-slate-300 max-w-xl">
              Fill the form — our team will WhatsApp you to confirm your slot at
              the {l.name} branch (or door step pick-up).
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-200">
              {[
                `Branch in ${l.name} (Pincode ${l.pincode})`,
                "Door step service available",
                "Train on your own manual or automatic car",
                "Friendly, professional trainers · safety-focused method",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <CheckIcon className="h-4 w-4 mt-0.5 flex-shrink-0 text-brand-redLight" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <BookingForm />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQAccordion
        faqs={l.faqs}
        title={`Driving Classes in ${l.displayName} — FAQs`}
        subtitle={`Common questions about courses, RTO process and pricing at our ${l.name} branch.`}
      />

      <CTABanner />

      <JsonLd
        data={[
          webPageSchema({
            name: l.metaTitle,
            description: l.metaDescription,
            path: `/locations/${l.slug}`,
          }),
          breadcrumbSchema(crumbs),
          locationServiceSchema(l),
          faqSchema(l.faqs),
          {
            "@context": "https://schema.org",
            "@type": "Place",
            name: l.displayName,
            url: absoluteUrl(`/locations/${l.slug}`),
            address: {
              "@type": "PostalAddress",
              streetAddress: l.branchAddress,
              addressLocality: l.name,
              postalCode: l.pincode,
              addressRegion: site.address.region,
              addressCountry: site.address.country,
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: l.geo.lat,
              longitude: l.geo.lng,
            },
          },
          ...rto.offices.map((o) => ({
            "@context": "https://schema.org",
            "@type": "GovernmentOffice",
            name: o.name,
            alternateName: o.code,
            address: {
              "@type": "PostalAddress",
              streetAddress: o.address,
              addressRegion: site.address.region,
              addressCountry: site.address.country,
            },
            areaServed: l.displayName,
          })),
        ]}
      />
    </>
  );
}
