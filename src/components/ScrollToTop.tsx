"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/LanguageProvider";

export default function ScrollToTop() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={t.nav.backToTop}
      title={t.nav.backToTop}
      className={`to-top fixed bottom-6 end-6 z-40 w-12 h-12 rounded-full bg-accent text-on-accent shadow-[var(--shadow-2)] flex items-center justify-center hover:-translate-y-1 ${
        visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none translate-y-3"
      }`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
