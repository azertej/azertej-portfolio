"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { site } from "@/site";
import Reveal from "./Reveal";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export default function Contact() {
  const { t } = useI18n();
  const c = t.contact;
  const [sent, setSent] = useState(false);

  const socials = [
    { label: c.socials.github, href: site.github, Icon: GitHubIcon },
    { label: c.socials.linkedin, href: site.linkedin, Icon: LinkedInIcon },
  ];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `From: ${name} (${email})\n\n${message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject || "Portfolio enquiry"
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
    form.reset();
  }

  const inputClass =
    "w-full bg-surface-2 border border-border rounded-xl px-4 py-3 text-sm text-ink placeholder:text-faint focus:outline-none focus:border-accent focus:bg-surface transition-colors";
  const labelClass = "block text-[11px] font-mono uppercase tracking-widest text-muted mb-2";

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
        <Reveal className="relative bg-surface rounded-3xl border border-border shadow-[var(--shadow-1)] overflow-hidden">
          {/* accent top bar */}
          <span className="absolute top-0 inset-x-0 h-1 bg-accent" aria-hidden="true" />

          <div className="p-7 sm:p-12">
            {/* Heading */}
            <div className="mb-12 max-w-2xl">
              <span className="font-mono text-xs tracking-[0.2em] text-muted uppercase">{c.eyebrow}</span>
              <h2 id="contact-heading" className="font-display mt-3 text-[clamp(34px,6vw,64px)] font-extrabold tracking-tight text-ink leading-[1.02]">
                {c.titleLead}{" "}
                <span className="relative inline-block">
                  {c.titleHi}
                  <span className="absolute -bottom-1 inset-x-0 h-[6px] bg-accent" aria-hidden="true" />
                </span>
              </h2>
              <p className="mt-6 text-muted leading-relaxed">{c.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16">
              {/* Contact info */}
              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-muted mb-6">{c.info.heading}</h3>

                <div className="space-y-6">
                  {/* Call */}
                  <div className="flex items-start gap-4">
                    <span className="w-11 h-11 rounded-2xl bg-accent-soft flex items-center justify-center shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z" />
                      </svg>
                    </span>
                    <div>
                      <div className="text-sm font-bold text-ink">{c.info.callMe}</div>
                      <a href={site.phoneHref} className="text-sm text-muted hover:text-ink transition-colors" dir="ltr">{c.info.phone}</a>
                      <p className="text-xs text-faint mt-1">{c.info.availability}</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <span className="w-11 h-11 rounded-2xl bg-accent-soft flex items-center justify-center shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="M3 7l9 6 9-6" />
                      </svg>
                    </span>
                    <div>
                      <div className="text-sm font-bold text-ink">{c.info.emailMe}</div>
                      <a href={`mailto:${site.email}`} className="text-sm text-accent-text hover:underline break-all" dir="ltr">{site.email}</a>
                    </div>
                  </div>

                  {/* Socials */}
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-widest text-faint mb-3">{c.info.connect}</div>
                    <div className="flex flex-wrap gap-2">
                      {socials.map(({ label, href, Icon }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-border rounded-full px-3.5 py-2 text-sm text-muted hover:text-ink hover:border-ink hover:bg-surface transition-all"
                        >
                          <Icon size={16} />
                          {label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      {c.form.name} <span className="text-accent-text">*</span>
                    </label>
                    <input id="name" name="name" type="text" required autoComplete="name" className={inputClass} placeholder={c.form.namePh} />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      {c.form.email} <span className="text-accent-text">*</span>
                    </label>
                    <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} placeholder={c.form.emailPh} dir="ltr" />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="subject" className={labelClass}>{c.form.subject}</label>
                  <input id="subject" name="subject" type="text" className={inputClass} placeholder={c.form.subjectPh} />
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className={labelClass}>
                    {c.form.message} <span className="text-accent-text">*</span>
                  </label>
                  <textarea id="message" name="message" required rows={5} className={`${inputClass} resize-y min-h-[120px]`} placeholder={c.form.messagePh} />
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-accent text-on-accent font-medium text-sm rounded-xl px-6 py-4 shadow-[var(--shadow-1)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-2)] transition-all duration-300"
                >
                  {c.form.send}
                  <span aria-hidden="true" className="rtl:rotate-180">→</span>
                </button>

                <p className="mt-3 text-xs text-muted" aria-live="polite">
                  {sent ? c.form.sent : c.form.helper}
                </p>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
