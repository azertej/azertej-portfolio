"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import Reveal from "./Reveal";

function Highlighted({ text, highlight }: { text: string; highlight: string }) {
  const idx = text.indexOf(highlight);
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <span className="bg-accent text-on-accent px-1 font-medium">{highlight}</span>
      {text.slice(idx + highlight.length)}
    </>
  );
}

export default function About() {
  const { t } = useI18n();
  const a = t.about;
  const cardBase = "card p-7 sm:p-9";

  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-border bg-section-alt">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
        {/* Header */}
        <Reveal className="mb-14 sm:mb-16">
          <span className="font-mono text-xs tracking-[0.2em] text-muted uppercase">{a.eyebrow}</span>
          <h2 id="about-heading" className="font-display font-extrabold tracking-tight mt-2 flex items-baseline gap-4 flex-wrap">
            <span className="text-4xl sm:text-5xl text-ink">{a.title}</span>
            <span
              className="text-[3rem] sm:text-[4.5rem] font-black tracking-tighter leading-none select-none"
              style={{ WebkitTextStroke: "1.5px var(--border)", color: "transparent" }}
              aria-hidden="true"
            >
              {a.ghost}
            </span>
          </h2>
        </Reveal>

        {/* Who I Am */}
        <Reveal className="card p-7 sm:p-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--on-accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
              </svg>
            </span>
            <h3 className="font-display text-lg font-bold text-ink">{a.whoIAm.heading}</h3>
          </div>

          {a.whoIAm.body.map((para, i) => (
            <p key={i} className="text-xl sm:text-2xl font-light text-ink leading-relaxed max-w-3xl">
              {i === 0 ? <Highlighted text={para} highlight={a.whoIAm.highlight} /> : para}
            </p>
          ))}

          <ul className="flex flex-wrap gap-2 mt-8" role="list">
            {a.whoIAm.traits.map((trait) => (
              <li key={trait}>
                <span className="inline-block border border-border rounded-full px-3 py-1 text-xs font-mono text-muted tracking-wide">
                  {trait}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Code Principles */}
          <Reveal className={cardBase} delay={80}>
            <h3 className="text-lg font-bold text-ink mb-6">{a.principles.heading}</h3>
            <ul className="space-y-4" role="list">
              {a.principles.items.map((p) => (
                <li key={p} className="flex gap-3 items-start">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-accent-soft flex items-center justify-center shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <span className="text-sm text-muted leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* How I Work */}
          <Reveal className={cardBase} delay={140}>
            <h3 className="text-lg font-bold text-ink mb-6">{a.howIWork.heading}</h3>
            <ol className="space-y-5" role="list">
              {a.howIWork.steps.map((step, i) => (
                <li key={step.name} className="flex gap-4">
                  <span className="font-mono text-sm font-bold text-accent-text pt-0.5 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-ink">{step.name}</div>
                    <p className="text-sm text-muted leading-relaxed mt-1">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
