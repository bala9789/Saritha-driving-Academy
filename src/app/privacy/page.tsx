import type { Metadata } from "next";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Saritha Academy",
  description:
    "Privacy policy explaining how Saritha Academy collects, uses and protects your personal data.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Privacy Policy", href: "/privacy" },
        ]}
      />
      <section className="container-x py-12 max-w-3xl prose-brand">
        <h1 className="font-display text-4xl font-extrabold">Privacy Policy</h1>
        <p>Last updated: 1 January 2026</p>
        <p>
          Saritha Academy ("we", "us", "our") respects your privacy. This policy
          explains how we collect and use your personal information when you
          visit {site.url} or enquire about our driving classes.
        </p>
        <h2>Information we collect</h2>
        <ul>
          <li>
            Name, phone, email and area when you fill our booking or contact
            form
          </li>
          <li>Standard analytics data via Google Analytics (anonymised IP)</li>
          <li>WhatsApp messages you choose to send us</li>
        </ul>
        <h2>How we use it</h2>
        <ul>
          <li>To respond to your enquiry and schedule your class</li>
          <li>
            To send course reminders, RTO test updates and review requests
          </li>
          <li>To improve our website and services</li>
        </ul>
        <h2>Sharing</h2>
        <p>
          We never sell your data. We only share with the RTO when processing
          your licence on your behalf.
        </p>
        <h2>Cookies</h2>
        <p>
          We use minimal cookies for analytics. You can disable them in your
          browser.
        </p>
        <h2>Your rights</h2>
        <p>Email {site.email} to request data deletion or correction.</p>
      </section>
    </>
  );
}
