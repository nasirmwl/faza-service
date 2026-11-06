import type { Content } from "@/lib/content-defaults";
import { faqs } from "@/lib/site";

const telephone = (phone: string) => `+1${phone.replace(/\D/g, "")}`;

export function absoluteUrl(path: string) {
  return path.startsWith("http") ? path : `${getSiteUrl()}${path}`;
}

export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

const areaServed = {
  "@type": "City",
  name: "Fairfax",
  containedInPlace: {
    "@type": "State",
    name: "Virginia",
  },
};

export function businessJsonLd({ settings, services, plans }: Content) {
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: settings.name,
    description:
      "Residential plumber in Northern Virginia for drains, leaks, water heaters, faucets, toilets, and other home plumbing.",
    url,
    image: `${url}/assets/images/hero-plumber.jpg`,
    logo: `${url}/assets/logo/logo-dark.png`,
    telephone: telephone(settings.phone),
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Fairfax",
      addressRegion: "VA",
      addressCountry: "US",
    },
    areaServed,
    priceRange: "$$",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Residential plumbing services",
      itemListElement: services.items.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: `${url}/services/${service.slug}`,
        },
      })),
    },
    makesOffer: plans.items.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      description: plan.description,
      price: plan.price,
      priceCurrency: "USD",
      url: `${url}/quote`,
    })),
  };
}

export function serviceJsonLd(service: Content["services"]["items"][number], settings: Content["settings"]) {
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription,
    url: `${url}/services/${service.slug}`,
    image: absoluteUrl(service.image),
    areaServed,
    provider: {
      "@type": "Plumber",
      name: settings.name,
      telephone: telephone(settings.phone),
      url,
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${url}${item.path}`,
    })),
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
