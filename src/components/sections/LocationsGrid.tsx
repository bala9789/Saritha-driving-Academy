import Link from "next/link";
import { locations } from "@/config/locations";
import { ArrowRightIcon, MapPinIcon } from "@/components/ui/Icons";

export default function LocationsGrid({
  limit,
  title = "Driving Classes Across",
  highlight = "North & West Chennai",
  subtitle = "We serve learners across Chennai with pickup-and-drop driving classes on your own car. Tap your neighborhood to see local routes, RTO details and pricing.",
  showCta = true,
}: {
  limit?: number;
  title?: string;
  highlight?: string;
  subtitle?: string;
  showCta?: boolean;
}) {
  const items = limit ? locations.slice(0, limit) : locations;

  return (
    <section id="locations" className="section bg-white">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="h-eyebrow">Areas We Serve</span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold">
            {title} <span className="text-brand-red">{highlight}</span>
          </h2>
          <p className="mt-3 text-slate-600">{subtitle}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((l) => (
            <Link
              key={l.slug}
              href={`/locations/${l.slug}`}
              className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-red hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-red/10 text-brand-red group-hover:bg-brand-red group-hover:text-white transition">
                  <MapPinIcon className="h-6 w-6" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                  {l.pincode}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">
                Driving School in {l.name}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {l.distanceFromBranch}
                {l.drivingMinutes > 0
                  ? ` · ${l.drivingMinutes} min away`
                  : " · Walk-in branch"}
              </p>
              <p className="mt-2 text-xs text-slate-500 line-clamp-2">
                Nearby: {l.nearby.slice(0, 4).join(", ")}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
                <span className="font-semibold text-brand-black">
                  {l.region}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-brand-red">
                  View Area <ArrowRightIcon className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {showCta && limit && limit < locations.length ? (
          <div className="mt-10 text-center">
            <Link href="/locations" className="btn-outline">
              View All Service Areas <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
