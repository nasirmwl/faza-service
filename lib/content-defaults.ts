import { plans, services, site } from "./site";

// The site's content when a section has no saved row in Supabase. The admin
// panel builds its forms from this shape, so a field added here becomes editable.
export const defaults = {
  settings: {
    name: site.name,
    email: site.email,
    phone: site.phone,
    location: site.location,
    quoteEmail: site.quoteEmail,
    logo: "/assets/logo/logo-header.png",
    promoEyebrow: site.contactStripPromo.eyebrow,
    promoTitle: site.contactStripPromo.title,
    promoDetail: site.contactStripPromo.detail,
    highlights: site.contactStripHighlights,
    seoTitle: "Plumber in Northern Virginia | Faza Service",
    seoDescription:
      "Fairfax plumber for drains, leaks, water heaters, faucets, and toilets. Upfront pricing before work starts. Call (571) 309-2341.",
  },
  home: {
    hero: {
      badge: "Limited time — new customers",
      title: "Your Trusted Local Plumbing Company in Northern Virginia",
      subtitle: "Quality plumbing for Northern Virginia homes. Fair prices. Work you can trust.",
      promo: "40% OFF Your First Service Call — Up to $100 off. New customers only.",
      primaryButton: "Get a quote",
      secondaryButton: "More about us",
      imageDesktop: "/assets/images/hero-cover.jpg",
      imageMobile: "/assets/images/mobile-hero-cover.jpeg",
      imageAlt: "Faza Service plumber with branded service van",
    },
    contactStrip: {
      eyebrow: "Talk to us",
      title: "Contact us",
      text: "Questions about a repair or quote? Call or email — we're happy to help.",
      callToAction: "Contact our expert plumber today!",
      button: "Get a quote",
    },
    about: {
      label: "About",
      title: "Your Trusted Local Plumbing Company in Northern Virginia",
      tagline: "Reliable plumbing. Honest pricing. Service you can trust.",
      paragraph1:
        "At Faza Service, we’re proud to serve Northern Virginia with dependable plumbing solutions, quality workmanship, and the personal care of a local, family-owned business.",
      paragraph2: "We treat every home with respect and every customer like a neighbor.",
      button: "About us",
      image: "/assets/images/about-faza-faucet.jpg",
      imageAlt: "Faza Service plumber installing a bathroom faucet",
    },
    whyUs: {
      label: "Why us?",
      button: "Get a quote",
      image: "/assets/images/about-team.jpg",
      imageAlt: "Professional Faza Service team",
      items: [
        {
          icon: "/assets/icons/fast-reliable.svg",
          title: "Reliable & On Time",
          text: "Clear communication, flexible scheduling, and dependable service.",
        },
        {
          icon: "/assets/icons/trained-team.svg",
          title: "Honest & Fair",
          text: "Upfront pricing with no unnecessary surprises.",
        },
        {
          icon: "/assets/icons/quality-work.svg",
          title: "Quality Work",
          text: "We take pride in every job and treat your home with care.",
        },
      ],
    },
    services: {
      label: "Our Services",
      title: "Plumbing Services",
      text: "Reliable plumbing for Northern Virginia homes, from small repairs to essential replacements.",
      learnMore: "Learn more",
      button: "Our services",
    },
    trustBar: [
      { value: "Decade", label: "Rooted in local homes" },
      { value: "40%", label: "Off your first service call" },
      { value: "9", label: "Specialty plumbing services" },
      { value: "Clear", label: "Upfront pricing before we start" },
    ],
    quoteBanner: {
      title: "Get a clear quote for your plumbing job today",
      text: "Up to $100 off · New customers only. Tell us what you need — we'll respond with upfront pricing before any work starts.",
      button: "Get a quote",
      reachTitle: "Reach us directly",
      callLabel: "Call us",
      emailLabel: "Email us",
      background: "/assets/images/footer-bg.jpg",
    },
  },
  about: {
    seoTitle: "About Our Fairfax Plumber",
    seoDescription:
      "Faza Service is a Northern Virginia plumber focused on honest pricing, clear communication, and careful work in your home.",
    eyebrow: "About us",
    title: "Local Service. Personal Care.",
    description:
      "Faza Service is a Fairfax plumber here for reliable work, honest pricing, and attention to every detail.",
    tagline: "Your home deserves quality work.",
    ctaTitle: "Ready when you are",
    ctaText: "Tell us what needs fixing. We’ll inspect, quote, and schedule a visit that fits your week.",
    ctaButton: "Get a quote",
    ctaImage: "/assets/images/hero-plumber.jpg",
    ctaImageAlt: "Faza Service technician",
  },
  servicesPage: {
    seoTitle: "Plumbing Services in Fairfax, VA",
    seoDescription:
      "Residential plumbing in Fairfax, VA: drains, water heaters, faucets, toilets, sump pumps, disposals, and valve work.",
    eyebrow: "Our Services",
    title: "Plumbing Services",
    description: "Residential plumbing in Fairfax, from small repairs to essential replacements.",
    detailEyebrow: "Fairfax plumbing",
    detailHeading: "What this visit covers",
    detailClosing:
      "Every visit in {location} includes a walkthrough, a clear quote, and a tidy finish. If the job grows, we tell you before we start extra work.",
    detailButton: "Get a quote",
  },
  services: { items: services },
  plans: { items: plans },
  contact: {
    seoTitle: "Contact a Fairfax Plumber",
    seoDescription:
      "Call (571) 309-2341 or email fazaplumbing@gmail.com. Faza Service is in Northern Virginia and replies the same business day.",
    eyebrow: "Contact",
    title: "Contact our expert plumber today",
    description: "Call, email, or send a project brief. We’ll get back the same business day.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Our location",
  },
  quote: {
    seoTitle: "Get a Plumbing Quote in Fairfax",
    seoDescription:
      "Request a plumbing quote in Fairfax, VA. Tell Faza Service what you need and get a clear estimate before any work starts. Call (571) 309-2341.",
    badge: "Get a quote",
    title: "Get a clear plumbing quote today",
    text: "Call {phone} or send the form — we’ll reply with a clear estimate.",
    backgroundDesktop: "/assets/images/testimonials-bg.jpg",
    backgroundMobile: "/assets/images/testimonials-bg-mobile.jpg",
  },
  footer: {
    title: "Need a Plumber?",
    text: "Get reliable plumbing service for your home today.",
    button: "Get a Quote",
    menuTitle: "Menu",
    servicesTitle: "Plumbing services",
    contactTitle: "Contact Info",
    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Our location",
    copyright: "Faza Service | All Rights Reserved",
    backgroundDesktop: "/assets/images/footer-bg.jpg",
    backgroundMobile: "/assets/images/footer-bg-mobile.png",
  },
};

export type Content = typeof defaults;
export type SectionKey = keyof Content;

export const sectionLabels: Record<SectionKey, string> = {
  home: "Home page",
  about: "About page",
  servicesPage: "Services page",
  services: "Services list",
  plans: "Plans & prices",
  contact: "Contact page",
  quote: "Quote page",
  footer: "Footer",
  settings: "Site settings",
};

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/\D/g, "")}`;
}
