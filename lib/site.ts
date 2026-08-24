export const site = {
  name: "Faza Service",
  tagline: "Affordable home repair services",
  email: "hello@fazaservice.com",
  phone: "(123) 456 - 789",
  phoneHref: "tel:123456789",
  address: "318 W Main Street, Charlottesville, VA 22902",
  location: "318 W Main Street, Charlottesville, VA 22902",
  quoteEmail: "nasirmovlamov@gmail.com",
  years: 20,
  socials: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    twitter: "https://www.twitter.com/",
    youtube: "https://www.youtube.com/",
  },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const plans = [
  {
    name: "Starter",
    price: "149",
    unit: "per visit",
    description: "Best for a single fix — leaks, hardware, or a quick repair.",
    featured: false,
    features: [
      "Up to 2 hours on site",
      "One repair category",
      "Same-week scheduling",
      "Written quote before work",
      "Clean-up included",
    ],
  },
  {
    name: "Home Care",
    price: "249",
    unit: "per visit",
    description: "Our most booked package for homes that need a few jobs done right.",
    featured: true,
    features: [
      "Up to 4 hours on site",
      "Two repair categories",
      "Priority scheduling",
      "Parts sourcing help",
      "Clean-up included",
      "30-day workmanship warranty",
    ],
  },
  {
    name: "Full House",
    price: "449",
    unit: "per visit",
    description: "A full-day visit for larger punch lists and multi-trade work.",
    featured: false,
    features: [
      "Full-day visit",
      "Multiple trades in one trip",
      "Next-available slot",
      "Dedicated project lead",
      "Follow-up visit included",
      "90-day workmanship warranty",
    ],
  },
];

export const services = [
  {
    slug: "general-repairs",
    title: "General Repairs",
    excerpt: "From leaky faucets to broken fixtures, we handle the everyday fixes that keep your home running.",
    description:
      "Faza Service covers the full range of household repairs — doors, drywall, hardware, weatherproofing, and more. One visit, one trusted team.",
    image: "/assets/services/general-repairs.jpg",
    icon: "/assets/icons/general-repairs.svg",
  },
  {
    slug: "painting-and-decorating",
    title: "Painting and decorating",
    excerpt: "Fresh walls, clean lines, and finishes that make every room feel new again.",
    description:
      "Interior and exterior painting, trim work, and decorative finishes. We prep properly so the color you pick is the color that lasts.",
    image: "/assets/services/painting.jpg",
    icon: "/assets/icons/painting.svg",
  },
  {
    slug: "electrical-repairs",
    title: "Electrical repairs",
    excerpt: "Safe, code-conscious electrical work for lights, outlets, and small upgrades.",
    description:
      "Lighting installation, outlet replacement, fixture swaps, and troubleshooting. We keep your home powered — and safe.",
    image: "/assets/services/electrical.jpg",
    icon: "/assets/icons/electrical.svg",
  },
  {
    slug: "plumbing-repairs",
    title: "Plumbing repairs",
    excerpt: "Fast response for leaks, clogs, fixtures, and everyday plumbing headaches.",
    description:
      "Faucets, toilets, drains, and supply lines. We find the source, fix it cleanly, and leave the space better than we found it.",
    image: "/assets/services/plumbing.jpg",
    icon: "/assets/icons/plumbing.svg",
  },
  {
    slug: "carpentry-services",
    title: "Carpentry services",
    excerpt: "Custom woodwork, repairs, and built-ins with a craftsman’s eye for detail.",
    description:
      "Trim, shelving, doors, decks, and custom carpentry. Solid joinery and finishes that belong in the home.",
    image: "/assets/services/carpentry.jpg",
    icon: "/assets/icons/carpentry.svg",
  },
  {
    slug: "furniture-assembly",
    title: "Furniture assembly",
    excerpt: "Flat-packs, office setups, and stubborn hardware — assembled the right way.",
    description:
      "We unpack, assemble, level, and place furniture so you can skip the instructions and the leftover screws.",
    image: "/assets/services/furniture.jpg",
    icon: "/assets/icons/furniture.svg",
  },
];

export const posts = [
  {
    slug: "common-problems-a-handyman-can-fix",
    title: "What are the common problems that a handyman can fix?",
    excerpt:
      "From dripping faucets to sticky doors, these are the jobs Faza Service handles every week — and why calling a pro saves time.",
    category: "Insight",
    date: "September 22, 2023",
    image: "/assets/blog/common-problems.jpg",
  },
  {
    slug: "essential-tools-every-handyman-should-have",
    title: "10 essential tools that every handyman should have",
    excerpt: "The kit we actually bring on site — and the tools worth owning if you like weekend projects.",
    category: "Tips",
    date: "September 22, 2023",
    image: "/assets/blog/essential-tools.jpg",
  },
  {
    slug: "storage-ideas-for-small-spaces",
    title: "Creative ideas for storage in small spaces: handyman solutions",
    excerpt: "Built-ins, vertical shelving, and clever corners that add space without adding square footage.",
    category: "Handyman",
    date: "September 22, 2023",
    image: "/assets/blog/storage-ideas.jpg",
  },
  {
    slug: "build-your-own-wooden-furniture",
    title: "Step by step guide to build your own wooden furniture",
    excerpt: "A practical walkthrough for a simple wood project — plus when it is smarter to call Faza Service.",
    category: "Insight",
    date: "September 22, 2023",
    image: "/assets/blog/wooden-furniture.jpg",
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
      "Thanks to the handyman, my bathroom now looks amazing. The result exceeded my expectations.",
    name: "Sophie Moore",
    city: "Charlottesville",
    avatar: "/assets/avatars/sophie.png",
  },
  {
    quote:
      "The handyman I hired to repair my fence was efficient and friendly. My fence looks brand new.",
    name: "Emily Thompson",
    city: "Charlottesville",
    avatar: "/assets/avatars/emily.png",
  },
];
