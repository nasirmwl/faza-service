import type { Metadata } from "next";
import { PageHero, ServicesSection } from "@/components/home";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Faza Service home repair offerings: general repairs, painting, electrical, plumbing, carpentry, and furniture assembly.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Explore our wide range of services"
        description="One team for the jobs that keep your home working — indoors and out."
      />
      <ServicesSection hideIntro />
    </>
  );
}
