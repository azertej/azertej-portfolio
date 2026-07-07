"use client";

import { useI18n } from "@/i18n/LanguageProvider";

export default function Footer() {
  const { t } = useI18n();
  const links = [
    { label: t.nav.services, href: "#services" },
    { label: t.nav.work, href: "#projects" },
    { label: t.nav.experience, href: "#experience" },
    { label: t.nav.education, href: "#education" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="border-t border-border py-8 px-6 sm:px-10">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-ink tracking-widest">
            AZER TEJ<span className="text-accent-text">.</span>
          </span>
          <span className="font-mono text-[11px] text-muted tracking-widest">
            © {new Date().getFullYear()} · {t.footer.builtWith}
          </span>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2" role="list">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-mono text-[11px] uppercase tracking-widest text-muted hover:text-ink transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
