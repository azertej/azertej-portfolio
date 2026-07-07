"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";

export default function Blog() {
  const { t } = useI18n();
  const b = t.blog;

  return (
    <section id="blog" aria-labelledby="blog-heading" className="border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
        {/* Header */}
        <Reveal className="flex items-end justify-between mb-8">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-muted uppercase">{b.eyebrow}</span>
            <h2 id="blog-heading" className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ink mt-2">
              {b.title}
            </h2>
          </div>
          <a
            href="#"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-ink border-b border-ink pb-0.5 hover:border-accent hover:text-muted transition-all"
          >
            {b.allPosts}
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>

        {/* Post list */}
        <ul role="list">
          {b.items.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 70} className="group border-t border-border">
              <a href="#" className="grid grid-cols-1 sm:grid-cols-[150px_1fr_auto] gap-3 sm:gap-8 items-baseline py-8">
                <div className="font-mono text-xs">
                  <div className="text-muted">{p.date}</div>
                  <div className="mt-1 text-faint uppercase tracking-widest">{p.category}</div>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink leading-snug group-hover:text-accent-text transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mt-2 max-w-xl">{p.excerpt}</p>
                </div>

                <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-3">
                  <span className="font-mono text-xs text-faint">{p.readTime}</span>
                  <span className="w-8 h-8 rounded-full border border-border group-hover:bg-accent group-hover:border-accent flex items-center justify-center transition-all duration-200 shrink-0">
                    <ArrowUpRight className="text-muted group-hover:text-on-accent transition-colors" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
          <li className="border-t border-border" aria-hidden="true" />
        </ul>
      </div>
    </section>
  );
}
