"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { Button, Container } from "./ui";
import {
  CloseIcon,
  MenuIcon,
} from "./icons";
import { nav, site } from "@/lib/site";

export function Header({ logo }: { logo?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [frosted, setFrosted] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;

      setScrolled(y > 8);

      if (y <= 8) {
        setFrosted(false);
      } else if (delta > 2) {
        setFrosted(true);
      } else if (delta < -2) {
        setFrosted(false);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !frosted || open;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
        solid
          ? `border-transparent bg-white backdrop-blur-none ${
              scrolled
                ? "shadow-[0_10px_28px_rgba(22,28,36,0.12)]"
                : "shadow-none"
            }`
          : "border-black/[0.06] bg-white/70 shadow-[0_8px_32px_rgba(22,28,36,0.06)] backdrop-blur-xl backdrop-saturate-150"
      }`}
    >
      <Container>
        <div className="grid grid-cols-[3rem_1fr_3rem] items-center py-4 lg:flex lg:justify-between">
          <Logo src={logo} className="col-start-2 justify-self-center lg:justify-self-start" />
          <nav className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-lg font-bold transition-colors hover:text-accent ${
                  pathname === item.href ? "text-accent" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-5 lg:flex">
            <a href={site.phoneHref} className="text-base font-bold text-navy hover:text-accent">
              {site.phone}
            </a>
            <Button href="/quote" size="sm" arrow>
              Get a Quote
            </Button>
          </div>
          <button
            type="button"
            className="col-start-3 flex h-12 w-12 items-center justify-center justify-self-end rounded-xl border border-line text-ink lg:hidden"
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
            <a
              href={site.phoneHref}
              className="rounded-xl bg-navy px-3 py-3 text-lg font-bold text-white"
            >
              Call {site.phone}
            </a>
            {[...nav, { href: "/quote", label: "Get a Quote" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-lg font-bold text-ink hover:bg-paper"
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
