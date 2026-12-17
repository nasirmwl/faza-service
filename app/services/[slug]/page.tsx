import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Container } from "@/components/ui";
import { SiteQuoteForm } from "@/components/site-quote-form";
import { JsonLd } from "@/components/json-ld";
import { getContent } from "@/lib/content";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/home";

export async function generateStaticParams() {
  const { services } = await getContent();
  return services.items.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { services } = await getContent();
  const service = services.items.find((item) => item.slug === slug);
  if (!service) {
    return { title: "Service" };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { services, servicesPage, settings } = await getContent();
  const service = services.items.find((item) => item.slug === slug);
  if (!service) notFound();

  const others = services.items.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(service, settings),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Plumbing services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <PageHero eyebrow={servicesPage.detailEyebrow} title={service.seoTitle} description={service.excerpt} />
      <section className="py-20">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="hover:text-ink">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-ink">{service.title}</li>
            </ol>
          </nav>
          <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="relative mb-10 overflow-hidden rounded-[24px] border border-white">
                <Image
                  src={service.image}
                  alt={`${service.seoTitle}`}
                  width={1180}
                  height={760}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-[88px] w-[88px] items-center justify-center rounded-3xl bg-ice">
                  <img src={service.icon} alt="" className="h-12 w-12" />
                </div>
                <h2 className="text-[32px] font-extrabold">{servicesPage.detailHeading}</h2>
              </div>
              <p className="mb-6 text-lg">{service.description}</p>
              <p className="mb-6">{service.localNote}</p>
              <ul className="mb-8 list-disc space-y-2 pl-5">
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mb-10">
                {servicesPage.detailClosing.replace("{location}", settings.location)}
              </p>
              <Button href="/quote" arrow>
                {servicesPage.detailButton}
              </Button>
            </div>
            <SiteQuoteForm compact />
          </div>
          <div className="mt-20 grid gap-7 sm:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="overflow-hidden rounded-[24px] border border-white bg-[#12305f]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={400}
                  className="h-44 w-full object-cover"
                />
                <div className="bg-accent p-6">
                  <h3 className="text-xl font-bold !text-[#04102a]">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
