"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { services } from "@/config/services";
import { CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";

export default function BookingForm({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState({
    name: "",
    phone: "",
    email: "",
    area: "Red Hills",
    service: services[0].name,
    date: "",
    message: "",
  });

  const onChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => setData({ ...data, [e.target.name]: e.target.value });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hi Saritha Academy, I'd like to book a class.\n\nName: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nArea: ${data.area}\nService: ${data.service}\nPreferred date: ${data.date}\n\n${data.message}`,
    );
    window.open(`https://wa.me/${site.whatsapp}?text=${text}`, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-card">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-100 text-green-600">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-4 font-display text-2xl font-bold">
          Thanks, {data.name || "friend"}!
        </h3>
        <p className="mt-2 text-slate-600">
          We’ve opened WhatsApp with your booking details. Our team will confirm
          your class within a short while.
        </p>
        <a href={`tel:${site.phone}`} className="btn-primary mt-5">
          Or Call {site.phoneDisplay}
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`rounded-2xl bg-white p-6 md:p-8 shadow-card ${compact ? "" : "border border-slate-100"}`}
    >
      {!compact && (
        <>
          <span className="chip">Book a Class</span>
          <h3 className="mt-3 font-display text-2xl font-extrabold">
            Book Your Driving Class
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Fill the form — our team will WhatsApp/Call you back to confirm.
          </p>
        </>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field
          label="Your Name"
          name="name"
          value={data.name}
          onChange={onChange}
          required
        />
        <Field
          label="Phone Number"
          name="phone"
          type="tel"
          value={data.phone}
          onChange={onChange}
          required
          pattern="[0-9+ ]{10,15}"
        />
        <Field
          label="Email (optional)"
          name="email"
          type="email"
          value={data.email}
          onChange={onChange}
        />
        <Field
          label="Your Area"
          name="area"
          value={data.area}
          onChange={onChange}
          required
        />

        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">
            Choose Service
          </label>
          <select
            name="service"
            value={data.service}
            onChange={onChange}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
          >
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
          </select>
        </div>

        <Field
          label="Preferred Start Date"
          name="date"
          type="date"
          value={data.date}
          onChange={onChange}
        />

        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">
            Message (optional)
          </label>
          <textarea
            name="message"
            value={data.message}
            onChange={onChange}
            rows={3}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
            placeholder="Tell us anything — e.g. preferred slot, door step pick-up address, manual / automatic car, etc."
          />
        </div>
      </div>

      <button type="submit" className="btn-primary mt-5 w-full text-base">
        <WhatsAppIcon className="h-5 w-5" /> Send via WhatsApp
      </button>
      <p className="mt-3 text-center text-xs text-slate-500">
        By submitting, you agree to be contacted by Saritha Academy. We never
        share your data.
      </p>
    </form>
  );
}

function Field(
  props: React.InputHTMLAttributes<HTMLInputElement> & { label: string },
) {
  const { label, ...rest } = props;
  return (
    <div>
      <label className="text-xs font-semibold text-slate-600">{label}</label>
      <input
        {...rest}
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
      />
    </div>
  );
}
