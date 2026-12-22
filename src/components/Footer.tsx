import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export function Footer() {
  const github = PROFILE.socials.find((s) => s.icon === 'github');
  const linkedin = PROFILE.socials.find((s) => s.icon === 'linkedin');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-white/[0.08] dark:bg-navy-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 font-display text-sm font-extrabold text-white">
              {PROFILE.initials}
            </span>
            <div>
              <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {PROFILE.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                .NET Backend &amp; Full Stack Developer · Chennai, India
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Socials & Back to top */}
          <div className="flex items-center gap-2">
            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-indigo-300"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-indigo-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-indigo-300"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 transition-colors hover:bg-indigo-500/20 dark:border-indigo-400/30 dark:text-indigo-300"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200/80 pt-5 text-center text-xs text-slate-500 dark:border-white/[0.06] dark:text-slate-500">
          © {year} {PROFILE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
