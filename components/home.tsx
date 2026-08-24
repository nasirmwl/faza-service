import Image from "next/image";
import Link from "next/link";
import { Badge, Button, Container } from "@/components/ui";
import {
  CheckIcon,
  EnvelopeIcon,
  HeadsetIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/icons";
import { plans, posts, services, site } from "@/lib/site";
import { Testimonials } from "@/components/testimonials";
import { QuoteForm } from "@/components/quote-form";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-8 pt-4">
      <div className="relative mx-auto max-w-[1395px] overflow-hidden rounded-[24px] bg-ice">
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          <img
            src="/assets/shapes/shape-v16.svg"
            alt=""
            className="absolute right-0 bottom-0 h-[92%] w-[62%] object-contain object-right-bottom"
          />
        </div>
        <div className="relative grid items-end lg:grid-cols-2">
          <Container className="relative z-10 py-16 lg:py-[120px] lg:pr-8">
            <div className="max-w-[590px]">
              <h1 className="mb-[18px] text-[44px] font-extrabold leading-[1.07] text-ink md:text-[64px] lg:text-[72px]">
                Affordable home repair services
              </h1>
              <p className="mb-10 max-w-[520px] text-lg leading-[1.67] text-muted">
                Faza Service keeps your home in shape — repairs, painting,
                plumbing, electrical, carpentry, and assembly. Reliable people,
                fair pricing, and work that lasts.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button href="/quote" arrow>
                  Get a quote
                </Button>
                <Button href="/about" variant="secondary">
                  More about us
                </Button>
              </div>
            </div>
          </Container>
          <div className="relative h-[420px] w-full self-stretch lg:h-auto lg:min-h-[640px]">
            <Image
              src="/assets/images/hero-worker.png"
              alt="Faza Service technician ready for home repairs"
              fill
              priority
              className="object-contain object-bottom"
              sizes="(max-width: 1024px) 100vw, 52vw"
            />
          </div>
        </div>
      </div>

      <Container className="relative z-10 -mt-6 md:-mt-10">
        <div className="grid overflow-hidden rounded-[24px] border border-line bg-white lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-10 p-8 md:flex-row md:items-start md:gap-12 md:p-12">
            <div className="flex-1">
              <div className="mb-5 flex items-center gap-2.5">
                <HeadsetIcon className="h-7 w-7 text-accent" />
                <h2 className="text-[22px] font-bold leading-none">Contact us</h2>
              </div>
              <p className="mb-2">
                <span className="font-bold text-ink">Email: </span>
                <a href={`mailto:${site.email}`} className="text-muted hover:text-ink">
                  {site.email}
                </a>
              </p>
              <p>
                <span className="font-bold text-ink">Phone: </span>
                <a href={site.phoneHref} className="text-muted hover:text-ink">
                  {site.phone}
                </a>
              </p>
            </div>
            <div className="hidden w-px self-stretch bg-line md:block" />
            <div className="flex-1">
              <div className="mb-5 flex items-center gap-2.5">
                <PinIcon className="h-7 w-7 text-accent" />
                <h2 className="text-[22px] font-bold leading-none">Our location</h2>
              </div>
              <p className="mb-0">{site.location}</p>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center bg-accent px-8 py-11 text-center">
            <h2 className="mb-6 max-w-[400px] text-[32px] font-extrabold leading-[1.26] text-ink md:text-[42px]">
              Contact our expert handyman today!
            </h2>
            <Button href="/quote" variant="black" arrow>
              Get a quote
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="py-20 lg:py-[120px]">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-[24px]">
            <Image
              src="/assets/images/about-20-years.jpg"
              alt="We've been working in the industry for 20 years"
              width={1180}
              height={900}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="mb-4 text-lg font-bold text-navy">About</p>
            <h2 className="mb-6 max-w-[540px] text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
              We’ve been working in the industry for 20 years
            </h2>
            <p className="mb-5">
              Faza Service started as a small local crew and grew into a trusted
              home-repair team. We show up on time, explain the work, and leave
              every job cleaner than we found it.
            </p>
            <p className="mb-10">
              Licensed technicians, honest quotes, and a 20-year reputation for
              getting the details right — from a single faucet to a full room
              refresh.
            </p>
            <Button href="/about" arrow>
              About us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function WhyUsSection() {
  return (
    <section className="pb-20 lg:pb-[120px]">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-4 text-lg font-bold text-navy">Why us?</p>
            <h2 className="mb-10 max-w-[540px] text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
              We’re a professional team offering the best services
            </h2>
            <div className="mb-10 space-y-8">
              <div className="flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ice">
                  <img src="/assets/icons/fast-reliable.svg" alt="" className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="mb-2 text-2xl font-bold">Fast and reliable</h3>
                  <p>
                    Same-week scheduling for most jobs, clear arrival windows,
                    and updates so you are never left guessing.
                  </p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ice">
                  <img src="/assets/icons/trained-team.svg" alt="" className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="mb-2 text-2xl font-bold">Skill & trained team</h3>
                  <p>
                    Electricians, plumbers, painters, and carpenters who treat
                    your home like their own.
                  </p>
                </div>
              </div>
            </div>
            <Button href="/quote" arrow>
              Get a quote
            </Button>
          </div>
          <div className="overflow-hidden rounded-[24px]">
            <Image
              src="/assets/images/about-team.jpg"
              alt="Professional Faza Service team"
              width={1180}
              height={900}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ServicesSection({ hideIntro = false }: { hideIntro?: boolean }) {
  return (
    <section className="rounded-t-[24px] bg-paper py-20 lg:py-[120px]">
      <Container>
        {hideIntro ? null : (
        <div className="mx-auto mb-16 max-w-[640px] text-center">
          <p className="mb-4 text-lg font-bold text-navy">Our services</p>
          <h2 className="mb-4 text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
            Explore our wide range of services
          </h2>
          <p>
            Plumbing, electrical, painting, carpentry, and everyday repairs —
            booked from one place, delivered by one team.
          </p>
        </div>
        )}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_2px_8px_rgba(22,28,36,0.06)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative h-[220px] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 388px"
                />
              </div>
              <div className="relative flex flex-1 flex-col px-[30px] pb-[42px] pt-[72px] text-center">
                <div className="absolute left-1/2 top-0 flex h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl bg-white shadow-[0_8px_24px_rgba(22,28,36,0.08)]">
                  <img src={service.icon} alt="" className="h-14 w-14" />
                </div>
                <h3 className="mb-1 text-2xl font-bold">{service.title}</h3>
                <p className="mb-6">{service.excerpt}</p>
                <span className="mt-auto inline-flex items-center justify-center gap-2 font-bold text-blue">
                  Learn more
                  <span aria-hidden className="text-xl leading-none">
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/services" arrow>
            Our services
          </Button>
        </div>
      </Container>
    </section>
  );
}

export function PricingSection({ hideIntro = false }: { hideIntro?: boolean }) {
  return (
    <section id="pricing" className="bg-paper py-20 lg:py-[120px]">
      <Container>
        {hideIntro ? null : (
          <div className="mx-auto mb-16 max-w-[640px] text-center">
            <p className="mb-4 text-lg font-bold text-navy">Pricing</p>
            <h2 className="mb-4 text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
              Simple packages for every project
            </h2>
            <p>
              Transparent visit rates. Materials are quoted separately so you
              only pay for the work you need.
            </p>
          </div>
        )}
        <div className="grid items-stretch gap-7 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex h-full flex-col rounded-[24px] p-8 md:p-10 ${
                plan.featured
                  ? "bg-accent text-ink shadow-[0_16px_40px_rgba(255,206,81,0.28)] lg:-translate-y-4"
                  : "border border-line bg-white"
              }`}
            >
              {plan.featured ? (
                <span className="mb-5 inline-flex w-fit rounded-xl bg-ink px-4 py-2 text-sm font-bold text-white">
                  Most popular
                </span>
              ) : (
                <span className="mb-5 inline-flex w-fit rounded-xl bg-ice px-4 py-2 text-sm font-bold text-navy">
                  Package
                </span>
              )}
              <h3 className="mb-2 text-[26px] font-extrabold">{plan.name}</h3>
              <p className={plan.featured ? "mb-7 text-ink/75" : "mb-7"}>{plan.description}</p>
              <div className="mb-8 flex items-end gap-1">
                <span className="text-[18px] font-bold">$</span>
                <span className="text-[56px] font-extrabold leading-none">{plan.price}</span>
                <span className={`mb-2 ml-1 text-base font-medium ${plan.featured ? "text-ink/70" : "text-muted"}`}>
                  {plan.unit}
                </span>
              </div>
              <ul className="mb-10 flex flex-1 flex-col gap-3.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        plan.featured ? "bg-ink text-accent" : "bg-ice text-navy"
                      }`}
                    >
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className={plan.featured ? "font-medium text-ink" : ""}>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                href={`/quote?plan=${encodeURIComponent(plan.name)}`}
                variant={plan.featured ? "black" : "primary"}
                arrow
                className="w-full"
              >
                Choose {plan.name}
              </Button>
            </article>
          ))}
        </div>
        <p className="mt-10 text-center text-[15px] text-muted">
          Hourly rate from $85. Custom jobs and emergency visits are quoted on request.
        </p>
      </Container>
    </section>
  );
}

export function BudgetCta() {
  return (
    <section className="bg-paper pb-20 lg:pb-[80px]">
      <div className="relative mx-auto max-w-[1395px] overflow-hidden rounded-[24px] bg-navy px-6 py-16 text-white md:px-16 lg:py-[94px]">
        <img
          src="/assets/shapes/shape-v12.svg"
          alt=""
          className="pointer-events-none absolute -left-24 top-1/2 hidden w-[55%] -translate-y-1/2 opacity-90 lg:block"
        />
        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="max-w-[550px]">
            <h2 className="mb-8 text-[36px] font-extrabold leading-[1.2] text-white md:text-[48px]">
              Get a budget today for your new project!
            </h2>
            <Button href="/quote" arrow>
              Get a quote
            </Button>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-white/70">Call us</p>
              <a href={site.phoneHref} className="inline-flex items-center gap-3 text-xl font-bold text-white hover:text-accent">
                <PhoneIcon className="h-6 w-6 text-accent" />
                {site.phone}
              </a>
            </div>
            <div>
              <p className="mb-2 text-white/70">Email us</p>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 text-xl font-bold text-white hover:text-accent">
                <EnvelopeIcon className="h-6 w-6 text-accent" />
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-[120px]">
      <Container>
        <div className="mx-auto mb-14 max-w-[640px] text-center">
          <p className="mb-4 text-lg font-bold text-navy">Testimonials</p>
          <h2 className="mb-4 text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
            What people say about our services
          </h2>
          <p>
            Homeowners across the city trust Faza Service for repairs that are
            done right the first time.
          </p>
        </div>
        <Testimonials />
        <div className="mt-12 text-center">
          <Button href="/quote" arrow>
            Get a quote
          </Button>
        </div>
      </Container>
    </section>
  );
}

export function BlogSection() {
  const [featured, ...rest] = posts;

  return (
    <section className="pb-20 lg:pb-[140px]">
      <Container>
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-[520px] text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
            Read our latest articles & news
          </h2>
          <Button href="/blog" variant="secondary" size="sm">
            Browse all articles
          </Button>
        </div>
        <div className="grid gap-7 lg:grid-cols-[1.15fr_1fr]">
          <Link
            href={`/blog/${featured.slug}`}
            className="group overflow-hidden rounded-[24px] border border-line bg-white"
          >
            <div className="relative h-[320px] overflow-hidden md:h-[380px]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
            <div className="p-8 md:p-10">
              <h3 className="mb-4 text-[26px] font-bold leading-snug md:text-[30px]">
                {featured.title}
              </h3>
              <p className="mb-6">{featured.excerpt}</p>
              <div className="flex items-center gap-3 text-[15px] font-medium text-soft">
                <span className="font-bold text-navy">{featured.category}</span>
                <span>{featured.date}</span>
              </div>
            </div>
          </Link>
          <div className="flex flex-col gap-7">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group grid overflow-hidden rounded-[24px] border border-line bg-white sm:grid-cols-[180px_1fr]"
              >
                <div className="relative h-[180px] sm:h-full">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="180px"
                  />
                </div>
                <div className="flex flex-col justify-center p-6">
                  <div className="mb-3 flex items-center gap-3 text-[14px] font-medium text-soft">
                    <span className="font-bold text-navy">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold leading-snug group-hover:text-navy">
                    {post.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function QuoteSection() {
  return (
    <section id="quote" className="bg-paper py-20 lg:py-[120px]">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-lg font-bold text-navy">Get a quote</p>
            <h2 className="mb-5 text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
              Tell us about your project
            </h2>
            <p className="mb-8">
              Send the form and we’ll email you back with a clear estimate. Most
              quotes go out the same business day.
            </p>
            <p className="text-[15px] text-muted">{site.location}</p>
          </div>
          <QuoteForm />
        </div>
      </Container>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="px-6 pt-6">
      <div className="mx-auto max-w-[1395px] overflow-hidden rounded-[24px] bg-ice px-6 py-16 text-center md:py-24">
        {eyebrow ? (
          <Badge className="mb-6">{eyebrow}</Badge>
        ) : null}
        <h1 className="mx-auto max-w-[760px] text-[42px] font-extrabold leading-[1.12] md:text-[56px]">
          {title}
        </h1>
        {description ? (
          <p className="mx-auto mt-5 max-w-[560px]">{description}</p>
        ) : null}
      </div>
    </section>
  );
}
