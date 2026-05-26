import { site } from "@/config/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

export default function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 md:hidden border-t border-slate-200 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <a
        href={`tel:${site.phone}`}
        className="flex items-center justify-center gap-2 py-3 font-semibold bg-brand-red text-white"
      >
        <PhoneIcon className="h-4 w-4" /> Call Now
      </a>
      <a
        href={`https://wa.me/${site.whatsapp}?text=Hi%20Saritha%20Academy%2C%20I%27d%20like%20to%20book%20a%20driving%20class`}
        target="_blank"
        rel="noopener"
        className="flex items-center justify-center gap-2 py-3 font-semibold bg-brand-black text-white"
      >
        <WhatsAppIcon className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  );
}
