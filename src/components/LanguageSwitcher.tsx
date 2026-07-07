"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { LOCALES, type Locale } from "@/i18n/dictionary";

export default function LanguageSwitcher({ className = "", dropUp = false }: { className?: string; dropUp?: boolean }) {
  const { locale, setLocale, t, dir } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const label = (l: Locale) => t.lang[l];

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.lang.label}
        className="flex items-center gap-1.5 h-9 px-2.5 rounded-full border border-border text-muted hover:text-ink hover:border-ink transition-colors"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
        </svg>
        <span className="font-mono text-[11px] uppercase tracking-widest">{locale}</span>
        <svg
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.lang.label}
          className={`absolute ${dropUp ? "bottom-full mb-2" : "top-11"} ${dir === "rtl" ? "start-0" : "end-0"} min-w-[9rem] bg-surface border border-border rounded-xl shadow-lg overflow-hidden py-1 z-50`}
        >
          {LOCALES.map((l) => (
            <li key={l} role="option" aria-selected={l === locale}>
              <button
                type="button"
                onClick={() => {
                  setLocale(l);
                  setOpen(false);
                }}
                className={`w-full text-start px-4 py-2 text-sm flex items-center justify-between gap-3 transition-colors ${
                  l === locale
                    ? "text-ink font-medium bg-surface-2"
                    : "text-muted hover:text-ink hover:bg-surface-2"
                }`}
              >
                <span>{label(l)}</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-faint">{l}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
