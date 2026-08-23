"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./logo";
import { Button, Container } from "./ui";
import {
  CloseIcon,
  EnvelopeIcon,
  FacebookIcon,
  InstagramIcon,
  MenuIcon,
  PinIcon,
  TwitterIcon,
  YoutubeIcon,
} from "./icons";
import { nav, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="hidden border-b border-line md:block">
        <Container>
          <div className="flex items-center justify-between py-5">
            <div className="flex items-center gap-8 text-[15px] text-muted">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-ink"
              >
                <EnvelopeIcon className="h-4 w-4 text-accent" />
                {site.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <PinIcon className="h-4 w-4 text-accent" />
                {site.address}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Social href={site.socials.facebook}>
                <FacebookIcon className="h-5 w-5" />
              </Social>
              <Social href={site.socials.instagram}>
                <InstagramIcon className="h-5 w-5" />
              </Social>
              <Social href={site.socials.twitter}>
                <TwitterIcon className="h-5 w-5" />
              </Social>
              <Social href={site.socials.youtube}>
                <YoutubeIcon className="h-5 w-5" />
              </Social>
            </div>
          </div>
        </Container>
      </div>

      <Container>
        <div className="flex items-center justify-between py-7">
          <Logo />
          <nav className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-lg font-medium transition-colors hover:text-accent ${
                  pathname === item.href ? "text-accent" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Button href="/quote" size="sm" arrow>
              Get a Quote
            </Button>
          </div>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-line text-ink lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-line bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-6">
            {[...nav, { href: "/quote", label: "Get a Quote" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-lg font-medium text-ink hover:bg-paper"
              >
                {item.label}
              </Link>
            ))}
          </Container>
        </div>
      ) : null}
    </header>
  );
}

function Social({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-accent"
    >
      {children}
    </a>
  );
}
