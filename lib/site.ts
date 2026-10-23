export const site = {
  name: "Faza Service",
  tagline: "Reliable Plumbing Services",
  email: "fazaplumbing@gmail.com",
  phone: "(571) 309-2341",
  phoneHref: "tel:5713092341",
  address: "Fairfax, Virginia",
  location: "Fairfax, Virginia",
  quoteEmail: "fazaplumbing@gmail.com",
  contactStripPromo: {
    eyebrow: "New customer offer",
    title: "40% OFF your first service call",
    detail: "Up to $100 off · New customers only",
  },
  contactStripHighlights: [
    "Upfront pricing before we start",
    "A decade rooted in local homes",
    "Drains, leaks, water heaters & more",
  ],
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
    seoTitle: "Faucet Replacement in Fairfax, VA",
    excerpt:
      "Professional replacement of faucets, fixtures, and everyday plumbing components.",
    description:
      "We replace leaky or outdated faucets and fixtures with quality parts so your sinks and showers work cleanly again.",
    seoDescription:
      "Faucet and fixture replacement in Fairfax, VA. Faza Service swaps leaky sinks and showers and quotes the job before any work starts.",
    localNote:
      "A dripping faucet wastes water and stains the sink. For Fairfax homes we replace the fixture, reconnect the supply lines, and check for leaks before we leave.",
    includes: [
      "Kitchen and bathroom faucet replacement",
      "Supply line and connection checks",
      "A clear quote before any extra work",
    ],
    image: "/assets/services/plumbing.jpg",
    icon: "/assets/icons/plumbing.svg",
  },
  {
    slug: "water-heater-services",
    title: "Water Heater Services",
    seoTitle: "Water Heater Service in Fairfax, VA",
    excerpt: "Water heater replacement and essential plumbing connections.",
    description:
      "From failed units to new installs, we handle water heater replacement and the plumbing connections your home needs.",
    seoDescription:
      "Water heater replacement in Fairfax, VA. Faza Service installs the new unit and the plumbing connections, with the price explained first.",
    localNote:
      "No hot water, rusty water, or a heater that has reached the end of its life are the usual reasons Fairfax homeowners call. We replace the unit and make the plumbing connections the install needs.",
    includes: [
      "Replacement of a failed water heater",
      "Plumbing connections for the new unit",
      "A walkthrough of what failed and what we installed",
    ],
    image: "/assets/services/water-heater.jpg",
    icon: "/assets/icons/water-heater.svg",
  },
  {
    slug: "garbage-disposal",
    title: "Garbage Disposal",
    seoTitle: "Garbage Disposal in Fairfax, VA",
    excerpt: "Garbage disposal replacement and installation for your kitchen.",
    description:
      "We install and replace garbage disposals so your kitchen sink drains smoothly and quietly.",
    seoDescription:
      "Garbage disposal installation and replacement in Fairfax, VA. Faza Service fits a new unit so the kitchen sink drains quietly.",
    localNote:
      "When a disposal jams, leaks, or will not turn on, replacement is often cleaner than another repair. We install the new unit and confirm the sink drains before we pack up.",
    includes: [
      "Removal of the old disposal",
      "Installation and connection of the new unit",
      "A drain check at the kitchen sink",
    ],
    image: "/assets/services/garbage-disposal.jpg",
    icon: "/assets/icons/garbage-disposal.svg",
  },
  {
    slug: "toilet-rebuild-replacement",
    title: "Toilet Rebuild & Replacement",
    seoTitle: "Toilet Repair in Fairfax, VA",
    excerpt:
      "Repair worn toilet parts or install a new unit for reliable flushing and fewer leaks.",
    description:
      "We rebuild toilets with quality parts or replace the full unit, including supply lines and seals, so your bathroom works reliably again.",
    seoDescription:
      "Toilet repair and replacement in Fairfax, VA. Faza Service rebuilds worn parts or installs a new toilet, including supply lines and seals.",
    localNote:
      "Running toilets, weak flushes, and leaks at the base are common in Fairfax bathrooms. We rebuild the working parts when that will last, or replace the toilet when it will not.",
    includes: [
      "Rebuild of worn internal parts",
      "Full toilet replacement when needed",
      "Supply lines and seals on a new install",
    ],
    image: "/assets/services/toilet-rebuild.jpg",
    icon: "/assets/icons/plumbing.svg",
  },
  {
    slug: "sump-pump-installation",
    title: "Sump Pump Installation",
    seoTitle: "Sump Pump Installation in Fairfax, VA",
    excerpt:
      "Protect basements and crawl spaces with properly installed sump pump systems.",
    description:
      "We install and connect sump pumps with correct discharge routing to help keep your lower level dry during heavy rain.",
    seoDescription:
      "Sump pump installation in Fairfax, VA. Faza Service installs the pump and routes the discharge to help keep basements and crawl spaces dry.",
    localNote:
      "Heavy rain shows up fast in lower levels. We install the pump and route the discharge so water has a path out of the basement or crawl space.",
    includes: [
      "Sump pump installation",
      "Discharge routing",
      "A check that the pump cycles as it should",
    ],
    image: "/assets/services/sump-pump.jpg",
    icon: "/assets/icons/water-heater.svg",
  },
  {
    slug: "drain-cleaning",
    title: "Drain Cleaning",
    seoTitle: "Drain Cleaning in Fairfax, VA",
    excerpt:
      "Clear slow or clogged drains in kitchens, bathrooms, and main lines.",
    description:
      "Professional drain cleaning for backed-up sinks, tubs, and floor drains — we diagnose the cause and restore proper flow.",
    seoDescription:
      "Drain cleaning in Fairfax, VA for slow or clogged kitchen, bathroom, and floor drains. Faza Service finds the cause and restores flow.",
    localNote:
      "A sink that fills while you wash dishes, or a tub that will not empty, usually needs more than a store plunger. We clean the drain and tell you what caused the backup.",
    includes: [
      "Kitchen, bathroom, and floor drains",
      "Diagnosis of the clog before cleaning",
      "Flow restored and explained before we leave",
    ],
    image: "/assets/services/drain-cleaning.jpg",
    icon: "/assets/icons/garbage-disposal.svg",
  },
  {
    slug: "prv-installation",
    title: "Pressure Reducing Valve (PRV) Installation",
    seoTitle: "PRV Installation in Fairfax, VA",
    excerpt:
      "Stabilize home water pressure and help protect pipes and fixtures.",
    description:
      "We install and adjust pressure reducing valves so your plumbing system runs at a safe, steady pressure.",
    seoDescription:
      "Pressure reducing valve installation in Fairfax, VA. Faza Service sets home water pressure to a steady level to help protect pipes and fixtures.",
    localNote:
      "Banging pipes, dripping fixtures, and appliances that wear out early can come from pressure that is too high. We install and adjust a pressure reducing valve so the system stays steady.",
    includes: [
      "Pressure reducing valve installation",
      "Pressure set to a safe, steady range",
      "A check of nearby fixtures after the change",
    ],
    image: "/assets/services/prv-installation.jpg",
    icon: "/assets/icons/general-repairs.svg",
  },
  {
    slug: "main-shut-off-valve-replacement",
    title: "Main Shut-Off Valve Replacement",
    seoTitle: "Shut-Off Valve Replacement in Fairfax, VA",
    excerpt:
      "Replace old or stuck main shut-off valves for safer emergency control.",
    description:
      "Upgrade failing main water shut-off valves so you can stop water quickly when it matters most.",
    seoDescription:
      "Main shut-off valve replacement in Fairfax, VA. Faza Service replaces stuck or failing valves so you can stop the water when you need to.",
    localNote:
      "If the main valve will not turn, or it weeps when it does, you cannot shut the house down when a line fails. We replace it so the water stops when you need it to.",
    includes: [
      "Replacement of a stuck or leaking main valve",
      "A test that the new valve opens and closes",
      "Water restored and the area left tidy",
    ],
    image: "/assets/services/shut-off-valve.jpg",
    icon: "/assets/icons/plumbing.svg",
  },
  {
    slug: "hose-bib-replacement",
    title: "Hose Bib Replacement",
    seoTitle: "Hose Bib Replacement in Fairfax, VA",
    excerpt:
      "Fix leaking outdoor spigots and install frost-proof hose bibs where needed.",
    description:
      "We replace worn hose bibs and outdoor faucets to stop leaks and improve yard and garden water access.",
    seoDescription:
      "Hose bib and outdoor faucet replacement in Fairfax, VA. Faza Service stops spigot leaks and can install a frost-proof hose bib.",
    localNote:
      "Outdoor spigots in Fairfax take a beating from winter and regular garden use. We replace leaking hose bibs and fit a frost-proof bib where the wall calls for it.",
    includes: [
      "Leaking outdoor faucet replacement",
      "Frost-proof hose bibs where they fit the wall",
      "A leak check at the new spigot",
    ],
    image: "/assets/services/hose-bib.jpg",
    icon: "/assets/icons/water-heater.svg",
  },
];

export const faqs = [
  {
    question: "Where does Faza Service work?",
    answer:
      "Faza Service provides residential plumbing in Fairfax, Virginia. Call (571) 309-2341 and we will confirm the visit.",
  },
  {
    question: "How does plumbing pricing work?",
    answer:
      "A service call for diagnosis is $39. Seasonal maintenance is $149. Drain cleaning is $249. Parts and any additional repairs are quoted before work begins, so you see the price before we start.",
  },
  {
    question: "What plumbing work do you do?",
    answer:
      "We replace faucets and fixtures, service water heaters, install garbage disposals, rebuild or replace toilets, install sump pumps, clean drains, install pressure reducing valves, replace main shut-off valves, and replace hose bibs.",
  },
  {
    question: "Is there a discount for new customers?",
    answer:
      "New customers can get 40% off the first service call, up to $100 off.",
  },
  {
    question: "How do I request a plumbing quote?",
    answer:
      "Call (571) 309-2341 or send the quote form. We reply the same business day with a clear estimate.",
  },
];

export const testimonials = [
  {
    quote:
      "I hired Faza Service to fix my faucet and I was impressed with their professionalism and speed. Excellent job!",
    name: "Christopher Doe",
    city: "Fairfax",
    avatar: "/assets/avatars/christopher.png",
  },
  {
    quote:
      "Thanks to the plumber, my bathroom now looks amazing. The result exceeded my expectations.",
    name: "Sophie Moore",
    city: "Fairfax",
    avatar: "/assets/avatars/sophie.png",
  },
  {
    quote:
      "The plumber I hired to repair my fence was efficient and friendly. My fence looks brand new.",
    name: "Emily Thompson",
    city: "Fairfax",
    avatar: "/assets/avatars/emily.png",
  },
];
