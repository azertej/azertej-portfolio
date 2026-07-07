"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import type { Dict } from "@/i18n/dictionary";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";

type Project = Dict["projects"]["items"][number];
type StatusKey = "completed" | "inProgress" | "paused";

const statusColor: Record<StatusKey, string> = {
  completed: "var(--success)",
  inProgress: "var(--warning)",
  paused: "var(--faint)",
};

const FILTER_KEYS = ["all", "fullstack", "frontend", "backend", "tool"] as const;

/* Project images keyed by project num — locale-independent */
const PROJECT_IMAGES: Record<string, string[]> = {
  "07": [
    "/projects/Q&A/Q&A.webp",
  ],
  "08": [
    "/projects/billing-cars/cars.png",
  ],
  "05": [
    "/projects/directpromoteur/hero-1.png",
    "/projects/directpromoteur/hero-2.png",
    "/projects/directpromoteur/map-section.png",
    "/projects/directpromoteur/project-info-2.png",
    "/projects/directpromoteur/project-info-3.png",
    "/projects/directpromoteur/promoter.png",
    "/projects/directpromoteur/promoter-2.png",
  ],
  "06": [
    "/projects/inherited/landingPage.png",
    "/projects/inherited/game.png",
    "/projects/inherited/contact.png",
  ],
  "01": [
    "/projects/aflred/transactionPage.jpg",
    "/projects/aflred/onboarding1.jpg",
    "/projects/aflred/createInvoice1.jpg",
    "/projects/aflred/invoiceDetail1.jpg",
    "/projects/aflred/OCR1.jpg",
    "/projects/aflred/justificatif1.jpg",
    "/projects/aflred/soldePage.jpg",
    "/projects/aflred/reccuring.jpg",
    "/projects/aflred/quotationDetail1.jpg",
    "/projects/aflred/numerotation.jpg",
    "/projects/aflred/invite-members.jpg",
    "/projects/aflred/verify.jpg",
  ],
  "02": [
    "/projects/gymate-landing/Screenshot_2.png",
    "/projects/gymate-landing/Screenshot_3.png",
    "/projects/gymate-landing/Screenshot_4.png",
    "/projects/gymate-landing/Screenshot_5.png",
    "/projects/gymate-landing/Screenshot_6.png",
    "/projects/gymate-landing/Screenshot_7.png",
    "/projects/gymate-landing/Screenshot_8.png",
    "/projects/gymate-landing/Screenshot_9.png",
    "/projects/gymate-landing/Screenshot_10.png",
    "/projects/gymate-landing/Screenshot_11.png",
    "/projects/gymate-landing/Screenshot_12.png",
    "/projects/gymate-landing/Screenshot_13.png",
    "/projects/gymate-landing/Screenshot_14.png",
    "/projects/gymate-landing/Screenshot_15.png",
    "/projects/gymate-landing/Screenshot_16.png",
    "/projects/gymate-landing/Screenshot_17.png",
    "/projects/gymate-landing/Screenshot_18.png",
    "/projects/gymate-landing/Screenshot_19.png",
    "/projects/gymate-landing/Screenshot_20.png",
    "/projects/gymate-landing/Screenshot_21.png",
  ],
  "04": [
    "/projects/restau/Screenshot_2.png",
    "/projects/restau/Screenshot_3.png",
    "/projects/restau/Screenshot_4.png",
    "/projects/restau/Screenshot_5.png",
    "/projects/restau/Screenshot_6.png",
    "/projects/restau/Screenshot_7.png",
    "/projects/restau/Screenshot_8.png",
    "/projects/restau/Screenshot_9.png",
    "/projects/restau/Screenshot_10.png",
  ],
  "03": [
    "/projects/gymate-dash/Screenshot_2.png",
    "/projects/gymate-dash/Screenshot_3.png",
    "/projects/gymate-dash/Screenshot_4.png",
    "/projects/gymate-dash/Screenshot_5.png",
    "/projects/gymate-dash/Screenshot_6.png",
    "/projects/gymate-dash/Screenshot_7.png",
    "/projects/gymate-dash/Screenshot_8.png",
    "/projects/gymate-dash/Screenshot_9.png",
  ],
};

/* -------------------------- Detail modal -------------------------- */

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useI18n();
  const m = t.projects.modal;
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const [slide, setSlide] = useState(0);

  const images = PROJECT_IMAGES[project.num] ?? [];
  const slides = images.length || 1;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowLeft") setSlide((s) => (s - 1 + slides) % slides);
      if (e.key === "ArrowRight") setSlide((s) => (s + 1) % slides);
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [onClose, slides]);

  const statusKey = project.status as StatusKey;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <button
        aria-label={m.close}
        onClick={onClose}
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm cursor-default"
        tabIndex={-1}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className="relative w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto bg-surface border border-border rounded-t-2xl sm:rounded-2xl shadow-2xl"
      >
        {/* Gallery */}
        <div className="relative aspect-[16/9] bg-surface-2 overflow-hidden">
          {images.length > 0 ? (
            <>
              {images.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`${project.title} screenshot ${i + 1}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ${
                    i === slide ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                />
              ))}
            </>
          ) : (
            <span
              className="absolute inset-0 flex items-center justify-center text-[110px] font-black tracking-tighter select-none"
              style={{ WebkitTextStroke: "1.5px var(--border)", color: "transparent" }}
              aria-hidden="true"
            >
              {project.num}
            </span>
          )}

          <span className="absolute top-3 start-3 text-[10px] font-mono uppercase tracking-widest text-on-accent bg-accent rounded-full px-2.5 py-1 z-10">
            {project.category}
          </span>

          {/* Carousel controls — only show when multiple images */}
          {slides > 1 && (
            <>
              <button
                type="button"
                aria-label={m.prev}
                onClick={() => setSlide((s) => (s - 1 + slides) % slides)}
                className="absolute start-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface/80 border border-border flex items-center justify-center text-ink hover:bg-surface transition-colors z-10"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <button
                type="button"
                aria-label={m.next}
                onClick={() => setSlide((s) => (s + 1) % slides)}
                className="absolute end-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface/80 border border-border flex items-center justify-center text-ink hover:bg-surface transition-colors z-10"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
              </button>
              <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5 z-10">
                {Array.from({ length: slides }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Slide ${i + 1}`}
                    onClick={() => setSlide(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${i === slide ? "bg-accent" : "bg-white/50"}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Close */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={m.close}
          className="absolute top-3 end-3 w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center text-muted hover:text-ink hover:border-ink transition-colors z-10"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>

        <div className="p-6 sm:p-8">
          <h3 id="project-modal-title" className="font-display text-2xl font-extrabold tracking-tight text-ink">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-muted mt-1">{project.category}</p>

          {/* Meta banner */}
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-s-2 border-accent bg-surface-2 rounded-e-lg px-4 py-3 text-sm">
            <span className="text-muted">
              {m.role}: <span className="text-ink font-medium">{project.role}</span>
            </span>
            <span className="text-muted">
              {m.timeline}: <span className="text-ink font-medium">{project.timeline}</span>
            </span>
            <span className="text-muted inline-flex items-center gap-1.5">
              {m.status}:
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: statusColor[statusKey] }} aria-hidden="true" />
                {t.projects.statuses[statusKey]}
              </span>
            </span>
          </div>

          <p className="mt-5 text-muted leading-relaxed">{project.longDescription}</p>

          {/* Tech used */}
          <div className="mt-6">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted mb-3">{m.techUsed}</h4>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1.5 text-xs font-mono text-accent-text bg-accent-soft rounded-full px-2.5 py-1">
                  {tag}
                  <span className="text-accent" aria-hidden="true">★</span>
                </span>
              ))}
            </div>
          </div>

          {/* Contributors tech */}
          {project.contributorsTech.length > 0 && (
            <div className="mt-5">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted mb-3">{m.techByContributors}</h4>
              <div className="flex flex-wrap gap-1.5">
                {project.contributorsTech.map((tag) => (
                  <span key={tag} className="text-xs font-mono text-muted border border-border rounded-full px-2.5 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#" className="inline-flex items-center gap-2 bg-accent text-on-accent text-sm font-medium rounded-full px-5 py-2.5 hover:opacity-90 transition-opacity">
              {m.live}
              <ArrowUpRight />
            </a>
            <a href="#" className="inline-flex items-center gap-2 border border-border text-ink text-sm font-medium rounded-full px-5 py-2.5 hover:border-ink transition-colors">
              {m.source}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------- Section ------------------------------ */

export default function Projects() {
  const { t } = useI18n();
  const [active, setActive] = useState<(typeof FILTER_KEYS)[number]>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const items = [...t.projects.items].sort((a, b) => a.num.localeCompare(b.num));
  const visible = useMemo(
    () => (active === "all" ? items : items.filter((p) => p.filterKey === active)),
    [active, items]
  );

  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
        {/* Header */}
        <Reveal className="flex items-end justify-between mb-8">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-muted uppercase">{t.projects.eyebrow}</span>
            <h2 id="projects-heading" className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ink mt-2">
              {t.projects.title}
            </h2>
          </div>
          <span className="hidden sm:block text-sm text-muted font-mono">
            {visible.length} {t.projects.shown}
          </span>
        </Reveal>

        {/* Filter tabs */}
        <Reveal className="flex flex-wrap gap-2 mb-12" delay={60}>
          {FILTER_KEYS.map((key) => {
            const isActive = key === active;
            return (
              <button
                key={key}
                onClick={() => setActive(key)}
                aria-pressed={isActive}
                className={`text-xs font-mono uppercase tracking-widest rounded-full px-4 py-2 transition-all duration-200 ${
                  isActive ? "bg-accent text-on-accent" : "border border-border text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {t.projects.filters[key]}
              </button>
            );
          })}
        </Reveal>

        {/* Grid */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {visible.map((p, i) => {
            const shownTags = p.tags.slice(0, 3);
            const overflow = p.tags.length - shownTags.length;
            const statusKey = p.status as StatusKey;
            const thumb = PROJECT_IMAGES[p.num]?.[0];
            return (
              <Reveal
                as="li"
                key={p.num}
                delay={i * 70}
                className="group card card-hover flex flex-col overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  className="flex flex-col h-full text-start"
                  aria-label={`${p.title} - ${t.projects.viewDetails}`}
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-[16/10] bg-gradient-to-br from-surface-2 to-bg overflow-hidden">
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={p.title}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span
                        className="absolute -bottom-4 -end-1 text-[120px] font-display font-extrabold leading-none tracking-tighter select-none transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1"
                        style={{ WebkitTextStroke: "1px var(--border)", color: "transparent" }}
                        aria-hidden="true"
                      >
                        {p.num}
                      </span>
                    )}
                    <span className="absolute top-3 start-3 text-[10px] font-mono uppercase tracking-widest text-on-accent bg-accent rounded-full px-2.5 py-1 z-10">
                      {t.projects.filters[p.filterKey as (typeof FILTER_KEYS)[number]]}
                    </span>
                    <span className="absolute bottom-3 end-3 w-9 h-9 rounded-full border border-border bg-surface/70 group-hover:bg-accent group-hover:border-accent flex items-center justify-center transition-all duration-300 z-10">
                      <ArrowUpRight className="text-muted group-hover:text-on-accent transition-colors" />
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-bold tracking-tight text-ink mb-2 group-hover:text-accent-text transition-colors">{p.title}</h3>
                    <p className="text-sm text-muted leading-relaxed mb-5 flex-1">{p.description}</p>

                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-faint">{p.date}</span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-muted">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: statusColor[statusKey] }} aria-hidden="true" />
                        {t.projects.statuses[statusKey]}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {shownTags.map((tag) => (
                        <span key={tag} className="text-[11px] font-mono text-muted bg-surface-2 rounded px-2 py-1">
                          {tag}
                        </span>
                      ))}
                      {overflow > 0 && (
                        <span className="text-[11px] font-mono text-muted border border-border rounded px-2 py-1">
                          +{overflow} {t.projects.moreTag}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </ul>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
