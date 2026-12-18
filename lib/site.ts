export const site = {
  name: "Faza Service",
  tagline: "Reliable Plumbing Services",
  email: "fazaplumbing@gmail.com",
  phone: "(571) 309-2341",
  phoneHref: "tel:5713092341",
  address: "Northern Virginia",
  location: "Northern Virginia",
  quoteEmail: "fazaplumbing@gmail.com",
  contactStripPromo: {
    eyebrow: "Free estimate",
    title: "A clear quote before we start",
    detail: "Every home is different. Call or send the form and we’ll reply before any work begins.",
  },
  contactStripHighlights: [
    "A clear estimate before we start",
    "A decade rooted in local homes",
    "Drains, leaks, water heaters & more",
  ],
  google: {
    placeId: "ChIJ2zYHVgqScEMR6aG9_xXPU0k",
    profile:
      "https://www.google.com/maps/place/Faza+Service+LLC/@38.836157,-77.288942,17z/data=!4m8!3m7!1s0x4370920a560736db:0x4953cf15ffbda1e9!8m2!3d38.836157!4d-77.288942!9m1!1b1!16s%2Fg%2F11_1yk21wv",
    writeReview:
      "https://search.google.com/local/writereview?placeid=ChIJ2zYHVgqScEMR6aG9_xXPU0k",
  },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

// Communities the company visits. These are service areas, not office locations.
export const serviceAreas = [
  "Fairfax",
  "Fair Lakes",
  "Chantilly",
  "Centreville",
  "Herndon",
  "Reston",
  "Vienna",
  "Burke",
  "Annandale",
  "Falls Church",
  "Oakton",
  "Ashburn",
  "Manassas",
  "Sterling",
  "Arlington",
  "Great Falls",
  "Clifton",
  "Woodbridge",
  "South Riding",
];

export const plans = [
  {
    name: "Service Call",
    price: "",
    unit: "",
    description:
      "Professional diagnosis of your plumbing issue. We identify the problem and explain your repair options.",
    featured: false,
    features: [],
  },
  {
    name: "Seasonal Maintenance",
    price: "",
    unit: "",
    description:
      "Water heater maintenance, seasonal plumbing checks, and winterizing services to help protect your home.",
    featured: true,
    features: [],
  },
  {
    name: "Drain Cleaning",
    price: "",
    unit: "",
    description:
      "Professional drain cleaning for clogged or slow drains and common drainage issues.",
    featured: false,
    features: [],
  },
];

export const services = [
  {
    slug: "toilet-rebuild-replacement",
    title: "Toilet Repair",
    seoTitle: "Toilet Repair and Replacement in Fairfax, VA",
    excerpt: "Running toilets, weak flushes, and full replacement.",
    description:
      "We rebuild toilets with quality parts or replace the full unit, including supply lines and seals, so your bathroom works reliably again.",
    seoDescription:
      "Toilet repair in Fairfax, VA for running toilets, weak flushes, and leaks at the base. Faza Service rebuilds the parts or replaces the toilet.",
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
    title: "Sump Pump Repair",
    seoTitle: "Sump Pump Repair in Fairfax, VA",
    excerpt: "Sump pump repair and installation for wet basements.",
    description:
      "We repair sump pumps that have stopped doing their job, and install new ones with discharge routing that helps keep your lower level dry.",
    seoDescription:
      "Sump pump repair and installation in Fairfax, VA. Faza Service fixes a failed pump or installs a new one so basements stay dry.",
    localNote:
      "Heavy rain shows up fast in lower levels. We repair the pump when it can be saved, or install a new one and route the discharge so water has a path out.",
    includes: [
      "Sump pump repair",
      "Sump pump installation and discharge routing",
      "A check that the pump cycles as it should",
    ],
    image: "/assets/services/sump-pump.jpg",
    icon: "/assets/icons/water-heater.svg",
  },
  {
    slug: "drain-cleaning",
    title: "Drain Cleaning",
    seoTitle: "Drain Cleaning in Fairfax, VA",
    excerpt: "Clogged sinks, tubs, toilets, and main line drains.",
    description:
      "We clear main line clogs and remove clogs from kitchen drains, bathrooms, and toilets so water moves again.",
    seoDescription:
      "Drain cleaning in Fairfax, VA for clogged kitchen sinks, bathroom drains, toilets, and main lines. Faza Service clears the clog and restores flow.",
    localNote:
      "A sink that fills while you wash dishes, a tub that will not empty, or a toilet that will not flush usually needs more than a store plunger. We clear the clog and tell you what caused the backup.",
    includes: [
      "Main line clog removal",
      "Kitchen drain, bathroom, and toilet clogs",
      "Flow restored and explained before we leave",
    ],
    image: "/assets/services/garbage-disposal.jpg",
    icon: "/assets/icons/garbage-disposal.svg",
  },
  {
    slug: "prv-installation",
    title: "Water Pressure Repair",
    seoTitle: "PRV Installation in Fairfax, VA",
    excerpt: "Low water pressure, PRV installation, and booster pumps.",
    description:
      "We test home water pressure, install pressure reducing valves when it is too high, and install booster pumps when it is too low.",
    seoDescription:
      "Low water pressure repair in Fairfax, VA. Faza Service tests the pressure, then installs a PRV or booster pump and confirms the plan first.",
    localNote:
      "Banging pipes, weak showers, and fixtures that wear out early often come from pressure that is too high or too low. We test it, then install a pressure reducing valve or a booster pump as the reading requires.",
    includes: [
      "Water pressure testing",
      "Pressure reducing valve (PRV) installation",
      "Booster pump installation",
    ],
    image: "/assets/services/prv-installation.jpg",
    icon: "/assets/icons/general-repairs.svg",
  },
  {
    slug: "main-shut-off-valve-replacement",
    title: "Shut-Off Valve Replacement",
    seoTitle: "Main Shut-Off Valve Replacement in Fairfax, VA",
    excerpt: "Main water shut-off valve and hose bib replacement.",
    description:
      "We replace failing main shut-off valves and worn hose bibs so you can stop the water when you need to and outdoor spigots stop leaking.",
    seoDescription:
      "Main shut-off valve replacement in Fairfax, VA. Faza Service replaces stuck main valves and leaking outdoor hose bibs.",
    localNote:
      "If the main valve will not turn, you cannot shut the house down when a line fails. Outdoor spigots take the same beating from winter and garden use. We replace the valve or hose bib and confirm it holds.",
    includes: [
      "Main shut-off valve replacement",
      "Hose bib and outdoor spigot replacement",
      "A test that the new valve opens, closes, and does not leak",
    ],
    image: "/assets/services/shut-off-valve.jpg",
    icon: "/assets/icons/plumbing.svg",
  },
  {
    slug: "water-treatment",
    title: "Water Filter Installation",
    seoTitle: "Water Softener Installation in Fairfax, VA",
    excerpt: "Water filtration and water softener installation.",
    description:
      "We install water filtration and softener systems so the water at the tap is cleaner and pipes pick up less scale.",
    seoDescription:
      "Water softener and filtration installation in Fairfax, VA. Faza Service installs the system and confirms the plan before work starts.",
    localNote:
      "Hard water and sediment show up as scale on fixtures and cloudy water at the tap. We install a filter or softener and check that the system is running before we leave.",
    includes: [
      "Water filtration installation",
      "Water softener installation",
      "A check that the new system is running",
    ],
    image: "/assets/services/water-treatment.jpg",
    icon: "/assets/icons/general-repairs.svg",
  },
  {
    slug: "water-heater-services",
    title: "Water Heater Repair",
    seoTitle: "Water Heater Repair and Installation in Fairfax, VA",
    excerpt: "No hot water, water heater repair, and replacement.",
    description:
      "We repair water heaters when the unit can be saved, and replace or install a new one when it cannot, including the plumbing connections the job needs.",
    seoDescription:
      "Water heater repair and installation in Fairfax, VA for no hot water, rusty water, and old heaters. Faza Service confirms the plan before work starts.",
    localNote:
      "No hot water, rusty water, or a heater at the end of its life are the usual reasons Fairfax homeowners call. We repair the unit when that will last, or replace it and make the plumbing connections the install needs.",
    includes: [
      "Repair when the water heater can be saved",
      "Replacement or installation of a new unit",
      "Plumbing connections and a walkthrough of the work",
    ],
    image: "/assets/services/water-heater.jpg",
    icon: "/assets/icons/water-heater.svg",
  },
  {
    slug: "faucet-fixture-replacement",
    title: "Faucet Repair",
    seoTitle: "Faucet Replacement in Fairfax, VA",
    excerpt: "Leaky kitchen and bathroom faucet replacement.",
    description:
      "We replace leaky or outdated faucets and fixtures with quality parts so your sinks and showers work cleanly again.",
    seoDescription:
      "Faucet replacement in Fairfax, VA for dripping kitchen and bathroom faucets. Faza Service installs the new fixture and checks for leaks.",
    localNote:
      "A dripping faucet wastes water and stains the sink. For Northern Virginia homes we replace the fixture, reconnect the supply lines, and check for leaks before we leave.",
    includes: [
      "Kitchen and bathroom faucet replacement",
      "Supply line and connection checks",
      "A clear quote before any extra work",
    ],
    image: "/assets/services/plumbing.jpg",
    icon: "/assets/icons/plumbing.svg",
  },
  {
    slug: "garbage-disposal",
    title: "Garbage Disposal Repair",
    seoTitle: "Garbage Disposal Installation in Fairfax, VA",
    excerpt: "Jammed, leaking, or dead garbage disposal replacement.",
    description:
      "We install and replace garbage disposals so your kitchen sink drains smoothly and quietly.",
    seoDescription:
      "Garbage disposal installation and replacement in Fairfax, VA. Faza Service replaces a jammed or leaking disposal so the kitchen sink drains.",
    localNote:
      "When a disposal jams, leaks, or will not turn on, replacement is often cleaner than another repair. We install the new unit and confirm the sink drains before we pack up.",
    includes: [
      "Removal of the old disposal",
      "Installation and connection of the new unit",
      "A drain check at the kitchen sink",
    ],
    image: "/assets/services/garbage-disposal-unit.jpg",
    icon: "/assets/icons/garbage-disposal.svg",
  },
];

export const faqs = [
  {
    question: "Do you have a plumber in Fairfax, VA?",
    answer:
      "Yes. Faza Service is a residential plumber for homes in Fairfax and nearby Northern Virginia. Call (571) 309-2341 and we will confirm the visit.",
  },
  {
    question: "Which communities do you visit?",
    answer:
      "We visit homes in Fairfax, Vienna, Oakton, Arlington, Great Falls, Ashburn, Sterling, South Riding, Manassas, Clifton, Woodbridge, and the other Northern Virginia communities on our service area page. We do not have a separate office in each community.",
  },
  {
    question: "Do you offer drain cleaning for clogged sinks and toilets?",
    answer:
      "Yes. We clear clogged kitchen sinks, bathroom drains, toilets, and main line drains, then tell you what caused the backup.",
  },
  {
    question: "Can you repair a water heater that has no hot water?",
    answer:
      "Yes. We repair a water heater when the unit can be saved, and replace it when it cannot. You get the estimate before any work starts.",
  },
  {
    question: "Do you fix leaky faucets and running toilets?",
    answer:
      "Yes. We replace dripping kitchen and bathroom faucets and repair running toilets, weak flushes, and leaks at the base.",
  },
  {
    question: "Will I know the cost before work starts?",
    answer:
      "Yes. We do not list set prices. We look at the job and confirm the estimate with you before any work begins.",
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
