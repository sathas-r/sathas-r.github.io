import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const github = PROFILE.socials.find((s) => s.icon === 'github');
  const linkedin = PROFILE.socials.find((s) => s.icon === 'linkedin');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-slate-200/70 bg-slate-100/60 py-14 sm:py-16 dark:border-white/[0.06] dark:bg-navy-900/40"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build"
          highlight="Something Reliable"
          description="Open to full-time software developer roles, client-facing IT opportunities, and technical discussions."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="surface-card p-6 sm:p-8"
        >
          <div className="grid gap-3.5 sm:grid-cols-3">
            {/* Email */}
            <div className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex min-w-0 items-center gap-3 text-sm text-slate-700 hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-300"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <p className="truncate font-medium">{PROFILE.email}</p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-indigo-300"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* Phone */}
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/90 p-3.5 text-sm text-slate-700 transition-colors hover:border-indigo-400/60 hover:text-indigo-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                <Phone className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Phone
                </p>
                <p className="truncate font-medium">{PROFILE.phone}</p>
              </div>
            </a>

            {/* Location */}
            <div className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/90 p-3.5 text-sm text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-200">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                <MapPin className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Location
                </p>
                <p className="truncate font-medium">{PROFILE.location}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-slate-200/80 pt-6 dark:border-white/[0.08]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-2.5 text-xs font-semibold text-white shadow-glow-sm transition-all hover:brightness-110"
            >
              <Mail className="h-4 w-4" />
              Email Me
            </a>
            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            )}
            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
