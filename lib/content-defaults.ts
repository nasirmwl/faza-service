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
    seoTitle: "Plumber in Fairfax, VA | Faza Service",
    seoDescription:
      "Fairfax plumber for drain cleaning, water heater installation, faucet replacement, and toilet repair. Free estimates. Call (571) 309-2341.",
  },
  home: {
    hero: {
      badge: "Free estimates",
      title: "Plumber in Fairfax, VA",
      subtitle: "Drain cleaning, leaky faucets, water heater repair, and toilet repair for Northern Virginia homes.",
      promo: "Tell us what you need. We’ll send a free estimate before any work starts.",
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
      label: "Family-owned",
      title: "Your trusted local plumber",
      tagline: "A Fairfax family business. Local people, careful work, and a clear estimate before we start.",
      points: ["Family-owned", "Locally trusted", "Fully insured"],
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
          text: "A clear estimate before we start, with no surprises.",
        },
        {
          icon: "/assets/icons/quality-work.svg",
          title: "Quality Work",
          text: "We take pride in every job and treat your home with care.",
        },
      ],
    },
    services: {
      label: "Plumbing services",
      title: "Drain Cleaning, Leaks, and Water Heaters",
      text: "Residential plumbing in Fairfax, VA, from clogged drains and leaky faucets to water heater and toilet repair.",
      learnMore: "Learn more",
      button: "Our services",
    },
    trustBar: [
      { value: "Decade", label: "Rooted in local homes" },
      { value: "Free", label: "Estimate before any work" },
      { value: "9", label: "Specialty plumbing services" },
      { value: "Same day", label: "Reply on business days" },
    ],
    quoteBanner: {
      title: "Get a clear quote for your plumbing job today",
      text: "Tell us what you need — we’ll reply with a free estimate before any work starts.",
      button: "Get a quote",
      reachTitle: "Reach us directly",
      callLabel: "Call us",
      emailLabel: "Email us",
      background: "/assets/images/footer-bg.jpg",
    },
  },
  about: {
    seoTitle: "Family-Owned Plumber in Fairfax, VA",
    seoDescription:
      "Faza Service is a family-owned local plumber in Fairfax for drain cleaning, faucet repair, water heaters, and toilet repair across Northern Virginia.",
    eyebrow: "Family-owned & locally trusted",
    title: "Your trusted local plumber",
    description:
      "Faza Service is a family-owned plumbing business in Fairfax. We live here, and the same local team comes to your home.",
    points: ["Family-owned", "Locally trusted", "Fully insured"],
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
      "Fairfax plumbing: drain cleaning, water heater installation, faucet replacement, toilet repair, PRV installation, and garbage disposal installation.",
    eyebrow: "Fairfax plumber",
    title: "Plumbing Services in Fairfax",
    description: "Drain cleaning, water heaters, faucets, and toilets for homes in Fairfax, VA.",
    detailEyebrow: "Fairfax plumbing",
    detailHeading: "What this visit covers",
    detailClosing:
      "Every visit in {location} includes a walkthrough, a clear quote, and a tidy finish. If the job grows, we tell you before we start extra work.",
    detailButton: "Get a quote",
  },
  services: { items: services },
  plans: { items: plans },
  contact: {
    seoTitle: "Contact a Plumber in Fairfax, VA",
    seoDescription:
      "Call a Fairfax plumber at (571) 309-2341. Faza Service handles drain cleaning, faucet leaks, and water heaters across Northern Virginia.",
    eyebrow: "Contact",
    title: "Contact our expert plumber today",
    description: "Call, email, or send a project brief. We’ll get back the same business day.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Our location",
  },
  quote: {
    seoTitle: "Free Plumbing Estimate in Fairfax, VA",
    seoDescription:
      "Request a free plumbing estimate in Fairfax, VA for drain cleaning, a leak, or water heater repair. Call (571) 309-2341.",
    badge: "Get a quote",
    title: "Get a clear plumbing quote today",
    text: "Call {phone} or send the form — we’ll reply with a clear estimate.",
    backgroundDesktop: "/assets/images/testimonials-bg.jpg",
    backgroundMobile: "/assets/images/testimonials-bg-mobile.jpg",
  },
  footer: {
    title: "Need a Plumber in Fairfax?",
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
  plans: "Service plans",
  contact: "Contact page",
  quote: "Quote page",
  footer: "Footer",
  settings: "Site settings",
};

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/\D/g, "")}`;
}
