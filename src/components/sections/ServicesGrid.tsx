import Link from "next/link";
import { services } from "@/config/services";
import { ArrowRightIcon, CarIcon } from "@/components/ui/Icons";

export default function ServicesGrid({ limit }: { limit?: number }) {
  const items = limit ? services.slice(0, limit) : services;
  return (
    <section id="services" className="section bg-white">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="h-eyebrow">Our Programs</span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold">
            Driving Classes Designed for{" "}
            <span className="text-brand-red">Every Learner</span>
          </h2>
          <p className="mt-3 text-slate-600">
            From absolute beginners and women learners to senior citizens and
            highway-shy professionals — Saritha Academy has a structured driving
            program for you.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-red hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-red/10 text-brand-red group-hover:bg-brand-red group-hover:text-white transition">
                  <CarIcon className="h-6 w-6" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                  {s.duration}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">{s.name}</h3>
              <p className="mt-1 text-sm text-slate-600 line-clamp-3">
                {s.tagline}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
                <span className="font-semibold text-brand-black">
                  {s.price}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-brand-red">
                  Learn More <ArrowRightIcon className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {limit && limit < services.length ? (
          <div className="mt-10 text-center">
            <Link href="/services" className="btn-outline">
              View All Services <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
