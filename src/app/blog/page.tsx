import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import CTABanner from "@/components/sections/CTABanner";
import { buildMetadata } from "@/lib/seo";
import { blogPosts } from "@/config/blog";
import { ArrowRightIcon, ClockIcon } from "@/components/ui/Icons";

export const metadata: Metadata = buildMetadata({
  title: "Driving Tips, Course Guides & Service Notes | Saritha Academy",
  description:
    "The Saritha Academy blog — course guides, mandatory requirements, door step service notes, car essentials and training timings for learners in Red Hills, Chennai.",
  path: "/blog",
});

export default function BlogIndex() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
        ]}
      />
      <section className="bg-brand-black text-white py-12 md:py-16">
        <div className="container-x">
          <span className="h-eyebrow !text-brand-redLight">
            Saritha Academy Blog
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold">
            Driving Tips, Guides & Road Safety
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Practical course guides, door step service notes and training tips
            from our trainers at Red Hills, Chennai.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 overflow-hidden hover:border-brand-red hover:shadow-card transition"
            >
              <div className="aspect-[16/10] bg-gradient-to-br from-brand-red via-brand-redDark to-brand-black grid place-items-center text-white font-display text-2xl font-extrabold p-6 text-center">
                {p.title.slice(0, 50)}…
              </div>
              <div className="flex flex-col flex-1 p-6">
                <span className="chip">{p.category}</span>
                <h2 className="mt-3 font-semibold text-lg leading-snug group-hover:text-brand-red">
                  {p.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                  {p.excerpt}
                </p>
                <div className="mt-auto pt-4 flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <ClockIcon className="h-3.5 w-3.5" /> {p.readMinutes} min
                    read
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-brand-red">
                    Read <ArrowRightIcon className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
