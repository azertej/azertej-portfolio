"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import Reveal from "./Reveal";

const icons: React.ReactNode[] = [
  <path key="i0" d="M8 6L3 12l5 6M16 6l5 6-5 6M13 4l-2 16" />,
  <g key="i1">
    <rect x="3" y="4" width="18" height="14" rx="1.5" />
    <path d="M3 9h18M8 21h8M12 18v3" />
  </g>,
  <g key="i2">
    <ellipse cx="12" cy="6" rx="8" ry="3" />
    <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
  </g>,
  <path key="i3" d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />,
];

export default function Services() {
  const { t } = useI18n();
  const s = t.services;

  return (
    <section id="services" aria-labelledby="services-heading" className="border-t border-border bg-section-alt">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
        {/* Header */}
        <Reveal className="flex items-end justify-between mb-14 sm:mb-16">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-muted uppercase">{s.eyebrow}</span>
            <h2 id="services-heading" className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ink mt-2">
              {s.title}
            </h2>
          </div>
        </Reveal>

        {/* Cards */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" role="list">
          {s.items.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 80}
              className="group card card-hover p-7"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent-soft group-hover:bg-accent flex items-center justify-center mb-6 transition-colors duration-300">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent-text group-hover:text-on-accent transition-colors duration-300"
                  aria-hidden="true"
                >
                  {icons[i]}
                </svg>
              </div>

              <h3 className="font-display text-lg font-bold tracking-tight text-ink mb-2">{item.title}</h3>
              <p className="text-sm text-muted leading-relaxed mb-6">{item.desc}</p>

              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted bg-surface-2 rounded-full px-2.5 py-1"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent" aria-hidden="true" />
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Guarantee banner */}
        <Reveal delay={120} className="mt-6 rounded-2xl border border-accent/25 overflow-hidden shadow-[var(--shadow-1)]">
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto]">
            {/* Left — main message */}
            <div className="flex items-center gap-5 px-7 py-6 bg-ink">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--on-accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <p className="text-sm sm:text-base text-bg font-medium leading-relaxed">{s.guarantee}</p>
            </div>
            {/* Right — commitment chips */}
            <div className="flex flex-col divide-y divide-accent/20 border-t sm:border-t-0 sm:border-s border-accent/25 bg-ink/95">
              {s.commitments.map((item) => (
                <div key={item} className="flex items-center gap-2.5 px-6 py-3.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-mono font-semibold text-accent tracking-widest uppercase whitespace-nowrap">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
