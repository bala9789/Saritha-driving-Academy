"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation, site } from "@/config/site";
import {
  PhoneIcon,
  WhatsAppIcon,
  MenuIcon,
  CloseIcon,
} from "@/components/ui/Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden md:block bg-brand-black text-white text-xs">
        <div className="container-x flex items-center justify-between py-2">
          <p>
            <span className="font-semibold text-brand-redLight">
              Door Step Service Available
            </span>{" "}
            · Mon–Sun 6 AM – 8 PM (Including Sunday) · Red Hills, Chennai 600052
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${site.phone}`}
              className="hover:text-brand-redLight inline-flex items-center gap-1.5"
            >
              <PhoneIcon className="h-3.5 w-3.5" /> {site.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}?text=Hi%20Saritha%20Academy%2C%20I%27d%20like%20to%20book%20a%20driving%20class`}
              target="_blank"
              rel="noopener"
              className="hover:text-brand-redLight inline-flex items-center gap-1.5"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 w-full transition-all ${
          scrolled ? "bg-white/95 shadow-md backdrop-blur" : "bg-white"
        }`}
      >
        <div className="container-x flex h-16 md:h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label={`${site.name} home`}
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-red text-white font-extrabold shadow-brand">
              SA
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg md:text-xl font-extrabold text-brand-black">
                {site.name}
              </span>
              <span className="text-[10px] md:text-xs uppercase tracking-widest text-brand-red font-semibold">
                {site.tagline}
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
            {navigation.primary.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-brand-ink hover:text-brand-red hover:bg-brand-cream transition"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <a
              href={`tel:${site.phone}`}
              className="btn-outline !py-2 !px-4 text-sm"
            >
              <PhoneIcon className="h-4 w-4" /> Call Now
            </a>
            <Link href="/booking" className="btn-primary !py-2 !px-5 text-sm">
              Book a Class
            </Link>
          </div>

          <button
            className="lg:hidden grid h-10 w-10 place-items-center rounded-lg border border-slate-200"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setOpen(false)}
            />
            <aside className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white p-6 shadow-2xl flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-lg font-extrabold">
                  {site.name}
                </span>
                <button
                  className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {navigation.primary.map((n) => (
                  <Link
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-4 py-3 text-base font-semibold hover:bg-brand-cream"
                  >
                    {n.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto grid gap-2 pt-6">
                <a href={`tel:${site.phone}`} className="btn-secondary">
                  <PhoneIcon className="h-4 w-4" /> {site.phoneDisplay}
                </a>
                <Link
                  href="/booking"
                  className="btn-primary"
                  onClick={() => setOpen(false)}
                >
                  Book a Class
                </Link>
              </div>
            </aside>
          </div>
        )}
      </header>
    </>
  );
}
