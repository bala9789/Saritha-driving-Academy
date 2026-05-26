import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { branch } from "@/config/locations";

/**
 * /locations — index page.
 * Since Saritha Academy currently has a single branch, this page redirects
 * to the Red Hills branch detail page to avoid a thin / duplicate page.
 * (When additional branches are added later, replace this with a real index.)
 */
export const metadata: Metadata = {
  title: "Our Branch",
  alternates: { canonical: `/locations/${branch.slug}` },
};

export default function LocationsIndexPage() {
  redirect(`/locations/${branch.slug}`);
}
