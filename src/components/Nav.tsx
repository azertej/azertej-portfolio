"use client";

import { useState, useEffect, useRef } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { LOCALES, type Locale } from "@/i18n/dictionary";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";

const SECTION_IDS = [
  "services",
  "projects",
  "experience",
  "education",
  "about",
  "contact",
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Nav() {
  const { t, locale, setLocale } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const navRef = useRef<HTMLElement>(null);

  const links = [
    { label: t.nav.services, id: "services" },
    { label: t.nav.work, id: "projects" },
    { label: t.nav.experience, id: "experience" },
    { label: t.nav.education, id: "education" },
    { label: t.nav.about, id: "about" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  function handleMobileNav(id: string) {
    setOpen(false);
    // let the menu close animation start before scrolling
    setTimeout(() => scrollTo(id), 320);
  }

  return (
    <header
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-bg/85 backdrop-blur-md border-b border-border" : ""
      }`}
    >
      <nav
        className="max-w-[1200px] mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          aria-label="Azer Tej - home"
          className="font-mono text-xs tracking-[0.2em] uppercase text-ink hover:text-muted transition-colors shrink-0"
        >
          AT<span className="text-accent-text">.</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-6" role="list">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative text-[13px] tracking-wide transition-colors ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-1.5 inset-x-0 h-px bg-accent transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:block" />
          <ThemeToggle className="hidden sm:flex" />
          <a
            href="#contact"
            className="hidden sm:inline-flex text-sm font-medium px-4 py-2 bg-accent text-on-accent rounded-full shadow-[var(--shadow-1)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-2)] transition-all duration-300"
          >
            {t.nav.hireMe}
          </a>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className={`block w-5 h-px bg-ink transition-all duration-300 origin-center ${open ? "rotate-45 translate-y-[3px]" : ""}`} />
            <span className={`block h-px bg-ink transition-all duration-300 ${open ? "w-5 -rotate-45 -translate-y-[3px]" : "w-3"}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-[36rem]" : "max-h-0"}`}>
        <div className="bg-bg border-b border-border px-6 pb-6 pt-2">
          {/* Nav links — programmatic scroll to avoid anchor + overflow issues */}
          <ul className="space-y-3" role="list">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => handleMobileNav(l.id)}
                  className="block w-full text-start text-2xl font-bold text-ink hover:text-muted transition-colors"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Bottom controls */}
          <div className="mt-6 flex items-center gap-3 flex-wrap">
            {/* Inline locale switcher — no dropdown, no overflow issues */}
            <div className="flex items-center gap-1.5" role="group" aria-label={t.lang.label}>
              {(LOCALES as readonly Locale[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLocale(l)}
                  className={`font-mono text-[11px] uppercase tracking-widest px-3 py-1.5 rounded-full border transition-colors ${
                    l === locale
                      ? "border-accent text-accent-text bg-accent-soft"
                      : "border-border text-muted hover:text-ink"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => handleMobileNav("contact")}
              className="inline-flex text-sm font-medium px-4 py-2 bg-accent text-on-accent rounded-full"
            >
              {t.nav.hireMe}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
