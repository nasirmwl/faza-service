import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Container } from "@/components/ui";
import { QuoteForm } from "@/components/quote-form";
import { JsonLd } from "@/components/json-ld";
import { services, site } from "@/lib/site";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/home";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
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
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const others = services.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(service),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Plumbing services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <PageHero eyebrow="Fairfax plumbing" title={service.title} description={service.excerpt} />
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
              <div className="relative mb-10 overflow-hidden rounded-[24px]">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={1180}
                  height={760}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-[88px] w-[88px] items-center justify-center rounded-3xl bg-ice">
                  <img src={service.icon} alt="" className="h-12 w-12" />
                </div>
                <h2 className="text-[32px] font-extrabold">What this visit covers</h2>
              </div>
              <p className="mb-6 text-lg">{service.description}</p>
              <p className="mb-6">{service.localNote}</p>
              <ul className="mb-8 list-disc space-y-2 pl-5">
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mb-10">
                Every visit in {site.location} includes a walkthrough, a clear
                quote, and a tidy finish. If the job grows, we tell you before
                we start extra work.
              </p>
              <Button href="/quote" arrow>
                Get a quote
              </Button>
            </div>
            <QuoteForm compact />
          </div>
          <div className="mt-20 grid gap-7 sm:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="overflow-hidden rounded-[24px] border border-line bg-white"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={400}
                  className="h-44 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
