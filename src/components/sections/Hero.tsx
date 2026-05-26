import { site } from "@/config/site";
import {
  WhatsAppIcon,
  CheckIcon,
  ShieldIcon,
  UsersIcon,
  AwardIcon,
  CarIcon,
} from "@/components/ui/Icons";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-black text-white">
      {/* Background pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(225,29,42,0.45), transparent 40%), radial-gradient(circle at 80% 70%, rgba(225,29,42,0.25), transparent 40%)",
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="container-x relative grid gap-10 py-16 md:py-24 lg:grid-cols-2 lg:items-center">
        <div className="animate-fade-up">
          <span className="chip !bg-white/10 !text-brand-redLight">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-redLight animate-pulse" />
            Driving School in Red Hills · Door Step Service Available
          </span>
          <h1 className="h-display mt-5 text-white">
            Best <span className="text-brand-red">Driving School</span> in{" "}
            <br className="hidden md:block" />
            Red Hills,{" "}
            <span className="underline decoration-brand-red decoration-[6px] underline-offset-4">
              Chennai
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            Learn car driving with confidence at{" "}
            <strong className="text-white">{site.name}</strong> — door step
            service, own car training, friendly &amp; professional trainers and
            a safety-focused learning method. Choose the 10-hour Essentials or
            20-hour Pro course at our Red Hills branch.
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <a
              href={`tel:${site.phone}`}
              className="btn-primary text-base !px-7 whitespace-nowrap w-fit"
            >
              {site.cta.primary} → {site.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}?text=Hi%20Saritha%20Academy%2C%20I%27d%20like%20to%20book%20a%20driving%20class`}
              target="_blank"
              rel="noopener"
              className="btn !bg-[#25D366] !text-white hover:!brightness-110 text-base whitespace-nowrap w-fit"
            >
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </a>
          </div>

          {/* Mini features */}
          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm">
            {[
              "Door Step Service Available",
              "Own Car Training Available",
              "Friendly & Professional Trainers",
              "Safety-Focused Learning",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-slate-200">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-red">
                  <CheckIcon className="h-3 w-3 text-white" />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Right — quick stats card */}
        <div className="relative animate-fade-up">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-brand-red/20 blur-2xl" />
          <div className="rounded-3xl bg-white text-brand-black p-6 md:p-8 shadow-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-red">
              Why Chennai Learners Trust Us
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold mt-2">
              Confidence behind the wheel —{" "}
              <span className="text-brand-red">on your own car</span>
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[
                { icon: AwardIcon, k: "10+ Yrs", v: "Trusted Experience" },
                {
                  icon: UsersIcon,
                  k: "Friendly",
                  v: "Professional Trainers",
                },
                { icon: CarIcon, k: "Own Car", v: "Door Step Training" },
                { icon: ShieldIcon, k: "Safety", v: "Focused Learning" },
              ].map(({ icon: Icon, k, v }) => (
                <div
                  key={k}
                  className="rounded-xl border border-slate-100 p-4 hover:shadow-card transition"
                >
                  <Icon className="h-6 w-6 text-brand-red" />
                  <p className="mt-2 text-xl font-extrabold">{k}</p>
                  <p className="text-xs text-slate-600">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl bg-brand-cream p-4 text-sm">
              <p className="font-semibold">
                📍 No.1, Jaya Durga Nagar, Sothupakkam Rd, Red Hills, Marambedu,
                Chennai 600052
              </p>
              <p className="text-slate-600 mt-0.5">{site.hoursLabel}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
