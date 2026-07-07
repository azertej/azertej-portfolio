"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import Reveal from "./Reveal";

export default function Experience() {
  const { t } = useI18n();
  const exp = t.experience;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border bg-section-alt"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
        {/* Header */}
        <Reveal className="mb-14 sm:mb-16">
          <span className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
            {exp.eyebrow}
          </span>
          <h2
            id="experience-heading"
            className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ink mt-2"
          >
            {exp.title}
          </h2>
        </Reveal>

        {/* Timeline */}
        <ol className="relative border-s border-border ms-1.5 sm:ms-2 space-y-8">
          {exp.items.map((item, i) => (
            <Reveal as="li" key={`${item.company}-${i}`} delay={i * 90} className="relative ps-8 sm:ps-12">
              {/* Dot marker */}
              <span
                className="absolute -start-[7px] top-8 w-3.5 h-3.5 rounded-full bg-accent ring-4 ring-[color:var(--bg)]"
                aria-hidden="true"
              />

              <div className="card card-hover p-6 sm:p-8">
                {/* Top row */}
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-4">
                    {/* Company logo */}
                    {item.company === "Stravos" ? (
                      <img
                        src="/experience/stravos.jpg"
                        alt="Stravos logo"
                        className="w-12 h-12 rounded-2xl object-cover shrink-0"
                      />
                    ) : item.company === "Inherited Games Studio" ? (
                      <img
                        src="/experience/inherited.png"
                        alt="Inherited Games Studio logo"
                        className="w-12 h-12 rounded-2xl object-cover bg-surface-2 shrink-0"
                      />
                    ) : (
                      <span
                        className="w-12 h-12 rounded-2xl bg-surface-2 flex items-center justify-center font-display font-bold text-lg text-ink shrink-0"
                        aria-hidden="true"
                      >
                        {item.company.trim().charAt(0)}
                      </span>
                    )}
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-ink leading-tight">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-accent-text mt-0.5">
                        {item.company}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-muted tracking-wide pt-1">
                    {item.period}
                  </span>
                </div>

                {/* Bullets */}
                <ul className="mt-5 space-y-2.5" role="list">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm text-muted leading-relaxed">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono text-accent-text bg-accent-soft rounded-full px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
