import type { Metadata } from "next";
import { PageHero, ServicesSection } from "@/components/home";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Reliable plumbing solutions for your home, from small repairs to essential replacements.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Plumbing Services"
        description="Reliable plumbing solutions for your home, from small repairs to essential replacements."
      />
      <ServicesSection hideIntro />
    </>
  );
}
