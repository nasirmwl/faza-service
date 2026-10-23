import type { Metadata } from "next";
import { PageHero, ServicesSection } from "@/components/home";

export const metadata: Metadata = {
  title: "Plumbing Services in Fairfax, VA",
  description:
    "Residential plumbing in Fairfax, VA: drains, water heaters, faucets, toilets, sump pumps, disposals, and valve work.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Plumbing Services"
        description="Residential plumbing in Fairfax, from small repairs to essential replacements."
      />
      <ServicesSection hideIntro />
    </>
  );
}
