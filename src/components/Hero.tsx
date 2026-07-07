"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useI18n } from "@/i18n/LanguageProvider";
import { site } from "@/site";
import {
  ArrowUpRight,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  PinIcon,
} from "./Icons";

const ticker = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
  "Drizzle ORM",
  "TanStack Query",
  "TanStack Router",
  "Zustand",
  "Drizzle Kit",
  "MySQL",
  "REST APIs",
  "Tailwind CSS",
  "Git",
  "LLMs",
  "Clerk",
  "Webhooks",
  "Zod",
  "SQL",
];

function CVButton() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex items-center gap-2 bg-accent text-on-accent text-sm font-medium rounded-full px-5 py-3 shadow-(--shadow-1) hover:-translate-y-0.5 hover:shadow-(--shadow-2) transition-all duration-300"
      >
        <DownloadIcon />
        {t.hero.downloadCV}
        <svg
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute bottom-full mb-2 inset-s-0 w-max min-w-full bg-surface border border-border rounded-xl shadow-lg overflow-hidden py-1 z-50"
        >
          <a
            role="menuitem"
            href={site.cv.en}
            download
            onClick={() => setOpen(false)}
            className="block px-5 py-2.5 text-sm text-muted hover:text-ink hover:bg-surface-2 transition-colors"
          >
            {t.hero.cvEn}
          </a>
          <a
            role="menuitem"
            href={site.cv.fr}
            download
            onClick={() => setOpen(false)}
            className="block px-5 py-2.5 text-sm text-muted hover:text-ink hover:bg-surface-2 transition-colors"
          >
            {t.hero.cvFr}
          </a>
        </div>
      )}
    </div>
  );
}

export default function Hero() {
  const { t } = useI18n();

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="min-h-screen flex flex-col justify-between pt-13"
    >
      <div className="flex-1 flex items-center px-6 sm:px-10 max-w-300 mx-auto w-full py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-16 items-center w-full">
          {/* Left — text */}
          <div>
            {/* Mobile circular photo */}
            <div className="lg:hidden flex justify-center mb-8 animate-in delay-1">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 border-border shadow-(--shadow-1)">
                <Image
                  src="/tejAzer.jpeg"
                  alt={t.hero.photoAlt}
                  width={144}
                  height={144}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Pills */}
            <div className="animate-in delay-1 flex flex-wrap items-center gap-2 mb-8">
              <span className="inline-flex items-center gap-2 border border-border rounded-full px-3 py-1 text-xs font-mono text-muted tracking-widest uppercase">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-accent inline-block animate-pulse"
                  aria-hidden="true"
                />
                {t.hero.available}
              </span>
              <span className="inline-flex items-center gap-1.5 border border-border rounded-full px-3 py-1 text-xs font-mono text-muted tracking-widest uppercase">
                <PinIcon className="text-accent-text" />
                {t.hero.location}
              </span>
            </div>

            {/* Greeting + name */}
            <p className="animate-in delay-2 font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-accent-text mb-4">
              {t.hero.greeting}
            </p>
            <div className="flex gap-4">
              <h1 className="animate-in delay-2 font-display font-extrabold leading-[0.88] tracking-tight text-[clamp(46px,9vw,108px)] text-ink uppercase">
                {t.hero.firstName}
              </h1>
              <h1 className="animate-in delay-3 font-display font-extrabold leading-[0.88] tracking-tight text-[clamp(46px,9vw,108px)] text-accent-text uppercase mb-5">
                {t.hero.lastName}
              </h1>
            </div>

            <p className="animate-in delay-3 text-lg sm:text-xl text-ink font-medium mb-5">
              {t.hero.role}
            </p>

            <p className="animate-in delay-4 text-base text-muted leading-relaxed font-light max-w-xl mb-7">
              {t.hero.intro}
            </p>

            {/* Skill pills */}
            <ul
              className="animate-in delay-4 flex flex-wrap gap-2 mb-9"
              role="list"
            >
              {t.hero.skills.map((s) => (
                <li key={s}>
                  <span className="inline-block border border-border rounded-full px-3 py-1 text-xs font-mono text-muted tracking-wide">
                    {s}
                  </span>
                </li>
              ))}
            </ul>

            {/* Stats */}
            <dl className="animate-in delay-4 grid grid-cols-3 gap-6 max-w-lg border-t border-border pt-6 mb-9">
              {t.hero.stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-ink leading-none">
                    {s.value}
                  </dt>
                  <dd className="mt-1.5 text-[10px] sm:text-[11px] font-mono text-muted uppercase tracking-widest">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>

            {/* CTAs */}
            <div className="animate-in delay-5 flex flex-wrap items-center gap-3">
              <CVButton />
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border text-ink text-sm font-medium rounded-full px-5 py-3 hover:border-ink transition-colors"
              >
                <GitHubIcon size={16} />
                {t.hero.github}
                <ArrowUpRight />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border text-accent-text text-sm font-medium rounded-full px-5 py-3 hover:border-accent transition-colors"
              >
                <LinkedInIcon size={16} />
                {t.hero.linkedin}
                <ArrowUpRight />
              </a>
            </div>
          </div>

          {/* Right — photo (desktop only) */}
          <div className="animate-in delay-3 hidden lg:block">
            <div className="relative mx-auto max-w-sm">
              <div className="relative aspect-4/5 rounded-[1.75rem] overflow-hidden border border-border shadow-(--shadow-2)">
                <Image
                  src="/tejAzer.jpeg"
                  alt={t.hero.photoAlt}
                  width={480}
                  height={600}
                  priority
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-ink/20 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
              {/* Rotated sticker */}
              <div
                className="absolute -bottom-5 -inset-s-5 w-24 h-24 rounded-full bg-accent flex items-center justify-center shadow-lg"
                style={{ transform: "rotate(-12deg)" }}
                aria-hidden="true"
              >
                <span className="font-mono text-[10px] font-bold tracking-widest text-center leading-tight uppercase text-on-accent whitespace-pre-line">
                  {t.hero.sticker}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee ticker */}
      <div
        className="border-t border-border py-4 overflow-hidden"
        aria-hidden="true"
      >
        <div className="marquee-inner flex gap-0 whitespace-nowrap w-max">
          {[...ticker, ...ticker].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-4 px-6 text-sm font-mono text-muted tracking-widest uppercase"
            >
              {item}
              <span className="text-accent-text text-base">&#x2756;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
