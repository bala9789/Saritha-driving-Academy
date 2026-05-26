import type { Metadata } from "next";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import CTABanner from "@/components/sections/CTABanner";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: `Photo Gallery — Cars, Trainers & Students | ${site.name}`,
  description:
    "Gallery of Saritha Academy — our friendly trainers, students learning on their own cars, and a typical day at our Red Hills, Chennai branch.",
  path: "/gallery",
});

const images = [
  {
    src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200",
    alt: "Driving instructor with student",
  },
  {
    src: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200",
    alt: "Modern car interior",
  },
  {
    src: "https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200",
    alt: "Practice car on road",
  },
  {
    src: "https://images.unsplash.com/photo-1486496146582-9ffcd0b2b2b7?w=1200",
    alt: "Steering wheel close-up",
  },
  {
    src: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1200",
    alt: "Female driver smiling",
  },
  {
    src: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200",
    alt: "White training car",
  },
  {
    src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200",
    alt: "Highway driving",
  },
  {
    src: "https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?w=1200",
    alt: "Reverse parking practice",
  },
  {
    src: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200",
    alt: "City driving Chennai",
  },
];

export default function GalleryPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Gallery", href: "/gallery" },
        ]}
      />
      <section className="bg-brand-black text-white py-12 md:py-16">
        <div className="container-x">
          <span className="h-eyebrow !text-brand-redLight">Gallery</span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold">
            Behind the Scenes at{" "}
            <span className="text-brand-red">{site.name}</span>
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Our trainers, students and a typical day at our Red Hills, Chennai
            branch.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img) => (
            <figure
              key={img.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-sm font-semibold text-white opacity-0 group-hover:opacity-100 transition">
                {img.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
