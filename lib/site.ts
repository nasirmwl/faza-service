export const site = {
  name: "Faza Service",
  tagline: "Reliable Plumbing Services",
  email: "fazaplumbing@gmail.com",
  phone: "(571) 309-2341",
  phoneHref: "tel:5713092341",
  address: "4554 Superior Sq, Fairfax, VA 22032",
  location: "4554 Superior Sq, Fairfax, VA 22032",
  quoteEmail: "fazaplumbing@gmail.com",
  contactStripPromo: {
    eyebrow: "New customer offer",
    title: "40% OFF your first service call",
    detail: "Up to $100 off · New customers only",
  },
  contactStripHighlights: [
    "Upfront pricing before we start",
    "10+ years serving local homeowners",
    "Drains, leaks, water heaters & more",
  ],
  years: 10,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export const plans = [
  {
    name: "Service Call",
    price: "39",
    unit: "",
    description:
      "Professional diagnosis of your plumbing issue. We identify the problem and explain your repair options.",
    featured: false,
    features: [],
  },
  {
    name: "Seasonal Maintenance",
    price: "149",
    unit: "",
    description:
      "Water heater maintenance, seasonal plumbing checks, and winterizing services to help protect your home.",
    featured: true,
    features: [],
  },
  {
    name: "Drain Cleaning",
    price: "249",
    unit: "",
    description:
      "Professional drain cleaning for clogged or slow drains and common drainage issues.",
    featured: false,
    features: [],
  },
];

export const services = [
  {
    slug: "faucet-fixture-replacement",
    title: "Faucet & Fixture Replacement",
    excerpt:
      "Professional replacement of faucets, fixtures, and everyday plumbing components.",
    description:
      "Professional replacement of faucets, fixtures, and everyday plumbing components.",
    image: "/assets/services/plumbing.jpg",
    icon: "/assets/icons/plumbing.svg",
  },
  {
    slug: "water-heater-services",
    title: "Water Heater Services",
    excerpt: "Water heater replacement and essential plumbing connections.",
    description: "Water heater replacement and essential plumbing connections.",
    image: "/assets/services/water-heater.jpg",
    icon: "/assets/icons/water-heater.svg",
  },
  {
    slug: "garbage-disposal",
    title: "Garbage Disposal",
    excerpt: "Garbage disposal replacement and installation for your kitchen.",
    description: "Garbage disposal replacement and installation for your kitchen.",
    image: "/assets/services/garbage-disposal.jpg",
    icon: "/assets/icons/garbage-disposal.svg",
  },
];

export const testimonials = [
  {
    quote:
      "I hired Faza Service to fix my faucet and I was impressed with their professionalism and speed. Excellent job!",
    name: "Christopher Doe",
    city: "Charlottesville",
    avatar: "/assets/avatars/christopher.png",
  },
  {
    quote:
      "Thanks to the plumber, my bathroom now looks amazing. The result exceeded my expectations.",
    name: "Sophie Moore",
    city: "Charlottesville",
    avatar: "/assets/avatars/sophie.png",
  },
  {
    quote:
      "The plumber I hired to repair my fence was efficient and friendly. My fence looks brand new.",
    name: "Emily Thompson",
    city: "Charlottesville",
    avatar: "/assets/avatars/emily.png",
  },
];
