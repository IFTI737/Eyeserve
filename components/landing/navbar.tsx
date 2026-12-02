"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/content";
import { ThemeToggle } from "@/components/theme-provider";
import { Logo } from "./logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Underline the link of the section currently in view.
  useEffect(() => {
    const els = NAV_LINKS.map((l) => document.getElementById(l.href.slice(1))).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-[60px] max-w-6xl items-center justify-between rounded-full border border-white/60 pr-2 pl-5 backdrop-blur-xl transition-all duration-500 dark:border-white/10 ${
          scrolled
            ? "bg-surface/90 shadow-[0_14px_40px_-18px_rgba(25,39,82,0.35)]"
            : "bg-surface/75 shadow-[0_10px_30px_-20px_rgba(25,39,82,0.3)]"
        }`}
      >
        <a href="#top" aria-label="EyeServe home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative rounded-full px-3.5 py-2 text-[12px] font-medium tracking-[0.08em] uppercase transition-colors ${
                  active === l.href ? "text-navy" : "text-muted hover:text-navy"
                }`}
              >
                {l.label}
                <span
                  className={`absolute inset-x-3.5 bottom-0.5 h-[2px] rounded-full bg-lime transition-transform duration-300 ${
                    active === l.href ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="btn-lime hidden items-center gap-1.5 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-lime-ink transition hover:brightness-105 sm:flex"
          >
            Get updates
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-navy lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-[28px] border border-line bg-surface/95 shadow-xl backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open ? "max-h-[560px] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col p-3">
          {NAV_LINKS.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3 font-display text-2xl font-extrabold tracking-wide text-navy uppercase hover:bg-surface-2"
              >
                {l.label}
                <span className="font-mono text-xs font-normal text-faint">0{i + 1}</span>
              </a>
            </li>
          ))}
          <li className="p-2">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-lime px-4 py-3 font-semibold text-lime-ink"
            >
              Get updates <ArrowUpRight className="h-4 w-4" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
