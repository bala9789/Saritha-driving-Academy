import { site } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

export default function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=Hi%20Saritha%20Academy%2C%20I%27d%20like%20to%20book%20a%20free%20first%20class`}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="hidden md:flex fixed bottom-6 right-6 z-40 h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.5)] hover:scale-110 transition animate-pulse-slow"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
