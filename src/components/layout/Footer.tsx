import Link from "next/link";
import { navigation, site } from "@/config/site";
import { locations } from "@/config/locations";
import {
  PhoneIcon,
  WhatsAppIcon,
  MapPinIcon,
  MailIcon,
  InstagramIcon,
} from "@/components/ui/Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-black text-slate-300">
      <div className="container-x py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link href="/" className="flex items-center gap-2.5 mb-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-red text-white font-extrabold">
              SA
            </span>
            <span className="font-display text-lg font-extrabold text-white">
              {site.name}
            </span>
          </Link>
          <p className="text-sm leading-relaxed">
            {site.tagline}. Trusted driving school in Red Hills, Chennai with
            door step service, own car training, friendly & professional
            trainers and a safety-focused learning method.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-brand-red transition"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-brand-red transition"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href={`tel:${site.phone}`}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-brand-red transition"
              aria-label="Call"
            >
              <PhoneIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Top Services</h3>
          <ul className="space-y-2 text-sm">
            {navigation.footer.services.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Branch */}
        <div>
          <h3 className="text-white font-semibold mb-4">Our Branch</h3>
          <ul className="space-y-2 text-sm">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/locations/${l.slug}`}
                  className="hover:text-white transition"
                >
                  Driving School in {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Reach Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPinIcon className="h-5 w-5 flex-shrink-0 text-brand-redLight" />
              <span>
                {site.address.street}
                <br />
                {site.address.locality}, {site.address.city}{" "}
                {site.address.postalCode}
                <br />
                {site.address.region}, {site.address.countryName}
              </span>
            </li>
            <li className="flex gap-2.5">
              <PhoneIcon className="h-5 w-5 flex-shrink-0 text-brand-redLight" />
              <a href={`tel:${site.phone}`} className="hover:text-white">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2.5">
              <MailIcon className="h-5 w-5 flex-shrink-0 text-brand-redLight" />
              <a
                href={`mailto:${site.email}`}
                className="hover:text-white break-all"
              >
                {site.email}
              </a>
            </li>
            <li className="text-xs text-slate-400 pt-2">{site.hoursLabel}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {navigation.footer.company.slice(-2).map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            ))}
            <Link href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
