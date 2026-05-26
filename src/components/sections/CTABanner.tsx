import Link from "next/link";
import { site } from "@/config/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

export default function CTABanner({
  title = "Start Learning Today — Door Step Service Available",
  subtitle = "Book your driving class at Saritha Academy, Red Hills. Train on your own car with friendly, professional trainers — across four daily 2-hour slots, Mon to Sat.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-brand-red text-white">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.4), transparent 40%)",
        }}
      />
      <div className="container-x relative py-14 md:py-20 grid gap-6 md:grid-cols-[1.4fr,1fr] md:items-center">
        <div>
          <span className="chip !bg-white/15 !text-white">
            Door Step Service · Own Car Training
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-extrabold leading-tight">
            {title}
          </h2>
          <p className="mt-3 text-white/90 max-w-2xl">{subtitle}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch">
          <a
            href={`tel:${site.phone}`}
            className="btn !bg-white !text-brand-red hover:!bg-slate-100"
          >
            <PhoneIcon className="h-5 w-5" /> Call {site.phoneDisplay}
          </a>
          <a
            href={`https://wa.me/${site.whatsapp}?text=Hi%20Saritha%20Academy%2C%20I%27d%20like%20to%20book%20a%20driving%20class`}
            target="_blank"
            rel="noopener"
            className="btn !bg-brand-black !text-white hover:!bg-brand-smoke"
          >
            <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
          </a>
          <Link
            href="/booking"
            className="btn !bg-brand-black !text-white hover:!bg-brand-smoke"
          >
            Book Online →
          </Link>
        </div>
      </div>
    </section>
  );
}
