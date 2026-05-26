"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { CloseIcon, WhatsAppIcon, PhoneIcon } from "@/components/ui/Icons";

const STORAGE_KEY = "sa-lead-popup-dismissed";

export default function LeadPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const t = window.setTimeout(() => setOpen(true), 25000);
    const exitHandler = (e: MouseEvent) => {
      if (e.clientY < 10 && !sessionStorage.getItem(STORAGE_KEY)) setOpen(true);
    };
    document.addEventListener("mouseout", exitHandler);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("mouseout", exitHandler);
    };
  }, []);

  const close = () => {
    setOpen(false);
    sessionStorage.setItem(STORAGE_KEY, "1");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4 animate-fade-up">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
        <button
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow hover:bg-white"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
        <div className="bg-brand-red text-white p-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest opacity-90">
            Door Step Service Available
          </p>
          <h3 className="font-display text-3xl font-extrabold mt-1">
            Book a Class
          </h3>
          <p className="mt-1 text-sm opacity-95">
            Own car training with friendly, professional trainers — a
            safety-focused method across four daily 2-hour slots.
          </p>
        </div>
        <div className="p-6 grid gap-3">
          <a
            href={`https://wa.me/${site.whatsapp}?text=Hi%20Saritha%20Academy%2C%20I%27d%20like%20to%20book%20a%20driving%20class`}
            target="_blank"
            rel="noopener"
            className="btn !bg-[#25D366] !text-white hover:!brightness-110 w-full"
          >
            <WhatsAppIcon className="h-5 w-5" /> Book on WhatsApp
          </a>
          <a href={`tel:${site.phone}`} className="btn-secondary w-full">
            <PhoneIcon className="h-5 w-5" /> Call {site.phoneDisplay}
          </a>
          <button
            onClick={close}
            className="text-xs text-slate-500 mt-1 hover:text-slate-700"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
