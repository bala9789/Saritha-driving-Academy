import { site } from "@/config/site";
import { MapPinIcon, PhoneIcon, ClockIcon } from "@/components/ui/Icons";

export default function MapEmbed({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section bg-white">
      <div className="container-x">
        {heading && (
          <div className="max-w-2xl mb-8">
            <span className="h-eyebrow">Find Us</span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold">
              Visit Our <span className="text-brand-red">Red Hills</span> Centre
            </h2>
            <p className="mt-3 text-slate-600">
              Walk in any day to enquire. Single branch — No.1, Jaya Durga
              Nagar, Sothupakkam Road, Red Hills, Chennai 600052.
            </p>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl bg-brand-cream p-6 lg:col-span-1">
            <h3 className="font-display text-xl font-bold">{site.name}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li className="flex gap-2.5">
                <MapPinIcon className="h-5 w-5 flex-shrink-0 text-brand-red" />
                <span>
                  {site.address.street}, {site.address.locality},{" "}
                  {site.address.city} {site.address.postalCode}
                </span>
              </li>
              <li className="flex gap-2.5">
                <PhoneIcon className="h-5 w-5 flex-shrink-0 text-brand-red" />
                <a href={`tel:${site.phone}`} className="hover:text-brand-red">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-2.5">
                <ClockIcon className="h-5 w-5 flex-shrink-0 text-brand-red" />
                <span>{site.hoursLabel}</span>
              </li>
            </ul>
            <a
              href={site.social.google}
              target="_blank"
              rel="noopener"
              className="btn-primary mt-5 w-full"
            >
              Get Directions →
            </a>
          </div>

          <div className="lg:col-span-2 overflow-hidden rounded-2xl border border-slate-200 shadow-card">
            <iframe
              title="Saritha Academy on Google Maps"
              src={site.mapsEmbed}
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
