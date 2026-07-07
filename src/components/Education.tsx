"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import Reveal from "./Reveal";

export default function Education() {
  const { t } = useI18n();
  const e = t.education;

  return (
    <section id="education" aria-labelledby="education-heading" className="border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
        {/* Header */}
        <Reveal className="mb-14 sm:mb-16">
          <span className="font-mono text-xs tracking-[0.2em] text-muted uppercase">{e.eyebrow}</span>
          <h2 id="education-heading" className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ink mt-2">
            {e.title}
          </h2>
        </Reveal>

        {/* Timeline */}
        <ol className="relative border-s border-border ms-1.5 sm:ms-2 space-y-8">
          {e.items.map((item, i) => (
            <Reveal as="li" key={item.degree} delay={i * 90} className="relative ps-8 sm:ps-12">
              <span
                className="absolute -start-[7px] top-6 w-3.5 h-3.5 rounded-full bg-accent ring-4 ring-[color:var(--bg)]"
                aria-hidden="true"
              />

              <div className="card card-hover p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-accent-text bg-accent-soft rounded-full px-3 py-1">
                    {item.category}
                  </span>
                  <span className="font-mono text-xs text-muted tracking-wide">{item.years}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">{item.degree}</h3>
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-accent-text mt-1.5 mb-3">
                  <span className="w-4 h-0.5 bg-accent" aria-hidden="true" />
                  {item.institution}
                </p>
                <p className="text-sm text-muted leading-relaxed mb-4">{item.description}</p>

                <ul className="space-y-2" role="list">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-sm text-muted leading-relaxed">
                      <span className="text-faint mt-0.5 shrink-0" aria-hidden="true">·</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
