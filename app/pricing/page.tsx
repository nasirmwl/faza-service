import type { Metadata } from "next";
import { PageHero, PricingSection } from "@/components/home";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Faza Service visit packages — Starter, Home Care, and Full House. Transparent rates, materials quoted separately.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple packages for every project"
        description="Choose a visit package or send a custom brief. Materials are always quoted separately."
      />
      <PricingSection hideIntro />
    </>
  );
}
