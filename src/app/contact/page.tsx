import type { Metadata } from "next";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import BookingForm from "@/components/sections/BookingForm";
import MapEmbed from "@/components/sections/MapEmbed";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import {
  PhoneIcon,
  WhatsAppIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = buildMetadata({
  title: `Contact Saritha Academy | Driving School in Red Hills, Chennai`,
  description: `Contact Saritha Academy — Call ${site.phoneDisplay}, WhatsApp ${site.phoneDisplay} or email ${site.email}. Visit No.1, Jaya Durga Nagar, Sothupakkam Rd, Red Hills, Chennai 600052.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />
      <section className="bg-brand-black text-white py-14 md:py-20">
        <div className="container-x">
          <span className="h-eyebrow !text-brand-redLight">Get in Touch</span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold">
            Contact Saritha Academy
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Call, WhatsApp or walk in to our Red Hills branch any day during
            business hours. We typically reply quickly to messages.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr,1.2fr]">
          <div className="grid gap-4 h-fit">
            <Card
              icon={PhoneIcon}
              title="Call Us"
              value={site.phoneDisplay}
              href={`tel:${site.phone}`}
              accent
            />
            <Card
              icon={WhatsAppIcon}
              title="WhatsApp"
              value={site.phoneDisplay}
              href={`https://wa.me/${site.whatsapp}?text=Hi%20Saritha%20Academy%2C%20I%27d%20like%20to%20enquire`}
            />
            <Card
              icon={MailIcon}
              title="Email"
              value={site.email}
              href={`mailto:${site.email}`}
            />
            <Card
              icon={MapPinIcon}
              title="Visit"
              value={`${site.address.street}, ${site.address.locality}, ${site.address.city} ${site.address.postalCode}`}
              href={site.social.google}
            />
            <Card icon={ClockIcon} title="Hours" value={site.hoursLabel} />
          </div>
          <BookingForm />
        </div>
      </section>

      <MapEmbed heading={false} />
    </>
  );
}

function Card({
  icon: Icon,
  title,
  value,
  href,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  value: string;
  href?: string;
  accent?: boolean;
}) {
  const inner = (
    <div
      className={`flex items-start gap-4 rounded-2xl p-5 ${accent ? "bg-brand-red text-white" : "bg-brand-cream"}`}
    >
      <span
        className={`grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl ${accent ? "bg-white/15 text-white" : "bg-white text-brand-red"}`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p
          className={`text-xs font-bold uppercase tracking-widest ${accent ? "text-white/80" : "text-slate-500"}`}
        >
          {title}
        </p>
        <p
          className={`mt-1 font-semibold ${accent ? "text-white" : "text-brand-black"}`}
        >
          {value}
        </p>
      </div>
    </div>
  );
  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener"
    >
      {inner}
    </a>
  ) : (
    inner
  );
}
