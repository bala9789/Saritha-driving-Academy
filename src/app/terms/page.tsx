import type { Metadata } from "next";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions | Saritha Academy",
  description:
    "Terms and conditions for enrolling in driving courses at Saritha Academy, Red Hills, Chennai.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Terms & Conditions", href: "/terms" },
        ]}
      />
      <section className="container-x py-12 max-w-3xl prose-brand">
        <h1 className="font-display text-4xl font-extrabold">
          Terms & Conditions
        </h1>
        <p>Last updated: 1 January 2026</p>

        <h2>Enrolment</h2>
        <p>
          Enrolment is confirmed only after payment of the agreed course fee for
          the selected program (10-hour Essentials Course or 20-hour Pro
          Course).
        </p>

        <h2>Mandatory Requirements</h2>
        <p>
          Before training begins the trainee must have a valid Licence or LLR, a
          mask, an ‘L’ sticker on the car, and valid car RC and insurance
          papers. Any damage during training is subject to the car’s insurance
          claim.
        </p>

        <h2>Conduct</h2>
        <p>
          Students must follow trainer guidance at all times. Intoxicated or
          unsafe behaviour will result in immediate termination of the course.
        </p>

        <h2>Door Step Service</h2>
        <p>
          Door step service is offered across Red Hills, Marambedu, Puzhal,
          Madhavaram, Kolathur, Manali and surrounding areas. Service to other
          locations is at our discretion.
        </p>

        <h2>Liability</h2>
        <p>
          Students train on their own car. In the unlikely event of damage
          during a session, responsibility rests with the registered owner of
          the vehicle and their motor insurance policy.
        </p>

        <h2>Contact</h2>
        <p>
          For any queries: {site.email} · {site.phoneDisplay}
        </p>
      </section>
    </>
  );
}
