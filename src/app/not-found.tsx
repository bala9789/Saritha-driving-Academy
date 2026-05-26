import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-24 text-center">
      <p className="text-7xl font-extrabold text-brand-red">404</p>
      <h1 className="mt-3 font-display text-3xl md:text-4xl font-extrabold">
        Page Not Found
      </h1>
      <p className="mt-3 text-slate-600 max-w-md mx-auto">
        Sorry, we couldn’t find that page. Head back home or book a driving
        class at Saritha Academy.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="btn-secondary">
          Go Home
        </Link>
        <Link href="/booking" className="btn-primary">
          Book a Class
        </Link>
      </div>
    </section>
  );
}
