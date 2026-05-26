import { testimonials } from "@/config/testimonials";

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-0.5 text-brand-red"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < rating ? "fill-current" : "fill-slate-300"}`}
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.2 1 5.9L10 15l-5.3 2.8 1-5.9L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="h-eyebrow">Student Reviews</span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
            What our learners say about{" "}
            <span className="text-brand-red">Saritha Academy</span>
          </h2>
          <p className="mt-4 text-slate-600">
            Real feedback from students who completed their driving course with
            Saritha Academy in Red Hills, Chennai.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl bg-brand-cream p-6 shadow-sm hover:shadow-card transition"
            >
              <Stars rating={t.rating} />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                <p>“{t.quote}”</p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-4">
                <span
                  className="grid h-11 w-11 place-items-center rounded-full bg-brand-red text-sm font-semibold text-white"
                  aria-hidden="true"
                >
                  {t.initials}
                </span>
                <div>
                  <div className="text-sm font-semibold text-brand-black">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {t.role} • {t.location}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
