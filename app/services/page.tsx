import type { Metadata } from "next";
import { PageHero, ServicesSection } from "@/components/home";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { servicesPage } = await getContent();

  return {
    title: servicesPage.seoTitle,
    description: servicesPage.seoDescription,
    alternates: { canonical: "/services" },
  };
}

export default async function ServicesPage() {
  const { servicesPage } = await getContent();

  return (
    <>
      <PageHero
        eyebrow={servicesPage.eyebrow}
        title={servicesPage.title}
        description={servicesPage.description}
      />
      <ServicesSection hideIntro />
    </>
  );
}
