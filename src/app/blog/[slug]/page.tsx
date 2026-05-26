import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import CTABanner from "@/components/sections/CTABanner";
import JsonLd from "@/components/seo/JsonLd";
import { blogPosts, getPostBySlug } from "@/config/blog";
import { buildMetadata } from "@/lib/seo";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/schema";
import { ClockIcon } from "@/components/ui/Icons";

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getPostBySlug(slug);
  if (!p) return {};
  return buildMetadata({
    title: p.title,
    description: p.excerpt,
    path: `/blog/${p.slug}`,
    keywords: p.tags,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getPostBySlug(slug);
  if (!p) notFound();

  const related = blogPosts.filter((b) => b.slug !== p.slug).slice(0, 3);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: p.title, href: `/blog/${p.slug}` },
        ]}
      />

      <article className="container-x py-10 max-w-3xl">
        <span className="chip">{p.category}</span>
        <h1 className="font-display text-3xl md:text-5xl font-extrabold mt-3 leading-tight">
          {p.title}
        </h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
          <span>{p.author}</span>
          <span>·</span>
          <span>
            {new Date(p.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <span className="inline-flex items-center gap-1">
            <ClockIcon className="h-3.5 w-3.5" /> {p.readMinutes} min read
          </span>
        </div>

        <div className="prose-brand mt-8">
          {p.content.split("\n\n").map((para, i) => {
            if (para.startsWith("## "))
              return <h2 key={i}>{para.replace("## ", "")}</h2>;
            if (para.startsWith("### "))
              return <h3 key={i}>{para.replace("### ", "")}</h3>;
            if (/^\d+\.\s/.test(para) || /^-\s/.test(para)) {
              const items = para
                .split("\n")
                .map((l) => l.replace(/^(\d+\.|-)\s/, ""));
              return (
                <ul key={i}>
                  {items.map((it, j) => (
                    <li key={j}>{it}</li>
                  ))}
                </ul>
              );
            }
            return <p key={i}>{para}</p>;
          })}
        </div>

        <div className="mt-12 rounded-2xl bg-brand-red text-white p-6 md:p-8 text-center">
          <p className="font-display text-2xl font-extrabold">
            Ready to start driving?
          </p>
          <p className="mt-2 text-white/90">
            Book your class at Saritha Academy, Red Hills — door step service
            available.
          </p>
          <Link href="/booking" className="btn !bg-white !text-brand-red mt-4">
            Book a Class →
          </Link>
        </div>
      </article>

      <section className="section bg-brand-cream">
        <div className="container-x">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold">
            Keep reading
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="rounded-2xl bg-white p-5 hover:shadow-card transition"
              >
                <span className="chip">{r.category}</span>
                <h3 className="mt-3 font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                  {r.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />

      <JsonLd
        data={[
          blogPostingSchema(p),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: p.title, href: `/blog/${p.slug}` },
          ]),
        ]}
      />
    </>
  );
}
