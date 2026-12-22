import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolio';
import {
  calculateExperienceBreakdown,
  formatDuration,
} from '../utils/experience';

export function Hero() {
  const github = PROFILE.socials.find((s) => s.icon === 'github');
  const linkedin = PROFILE.socials.find((s) => s.icon === 'linkedin');
  const { fullTimeMonths, internshipMonths } = calculateExperienceBreakdown(EXPERIENCES);
  const fullTimeText = formatDuration(fullTimeMonths);
  const internshipText = formatDuration(internshipMonths);

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-14 pt-24 sm:pb-16 sm:pt-28 lg:pb-16 lg:pt-28"
    >
      {/* Subtle Background Grid & Ambient Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_78%)] dark:bg-grid-dark"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-blue-500/15 blur-[110px] dark:bg-blue-600/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-20 h-[380px] w-[380px] rounded-full bg-violet-500/15 blur-[120px] dark:bg-violet-600/20"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {PROFILE.availabilityText}
              </span>
            </motion.div>

            {/* Greeting & Name */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-400">
                Hello, I&apos;m
              </p>
              <h1 className="mt-2 text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl dark:text-white">
                {PROFILE.name}
              </h1>
            </motion.div>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-4 text-lg font-semibold text-slate-800 sm:text-xl dark:text-slate-200"
            >
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-300 dark:to-violet-400">
                {PROFILE.professionalTitle}
              </span>
            </motion.p>

            {/* Intro */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-400"
            >
              {PROFILE.tagline}
            </motion.p>

            {/* Location line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="mt-5 inline-flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
            >
              <MapPin className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
              <span>{PROFILE.location}</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span>
                {fullTimeText} Full-Time
                {internshipMonths > 0 ? ` (+ ${internshipText} Internship)` : ''}
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePdfUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 dark:border-white/15 dark:bg-navy-850/90 dark:text-slate-100 dark:hover:border-indigo-400/60 dark:hover:text-indigo-300"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-8 flex items-center gap-3"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Connect
              </span>
              <span className="h-px w-8 bg-slate-300 dark:bg-slate-700" />
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-indigo-400/60 dark:hover:text-indigo-300"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-indigo-400/60 dark:hover:text-indigo-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-indigo-400/60 dark:hover:text-indigo-300"
              >
                <Mail className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Full-Sized Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[360px] min-w-0 sm:max-w-[420px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[440px]"
          >
            {/* Ambient Gradient Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-blue-600/30 via-indigo-500/20 to-violet-600/35 blur-2xl"
            />

            {/* Gradient Border Frame */}
            <div className="relative rounded-[1.75rem] bg-gradient-to-br from-blue-500/70 via-indigo-500/50 to-violet-500/70 p-[2px] shadow-card">
              <div className="relative aspect-[19/20] overflow-hidden rounded-[calc(1.75rem-2px)] bg-navy-900">
                {PROFILE.profileImageUrl ? (
                  <img
                    src={PROFILE.profileImageUrl}
                    alt={`${PROFILE.name} - Full Stack Developer`}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-navy-900">
                    <span className="bg-gradient-to-br from-blue-400 via-indigo-300 to-violet-400 bg-clip-text font-display text-7xl font-extrabold text-transparent">
                      {PROFILE.initials}
                    </span>
                  </div>
                )}

                {/* Subtle Bottom Vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent"
                />

                {/* Bottom Overlay Info Card */}
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-navy-950/70 p-3.5 backdrop-blur-md">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-white">
                        {PROFILE.name}
                      </p>
                      <p className="truncate text-[11px] text-indigo-200">
                        .NET 8 · ASP.NET Core · React.js
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                      {fullTimeText}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Floating Accent Chips (desktop/tablet) */}
            <div className="pointer-events-none absolute -left-5 top-8 hidden items-center gap-2 rounded-xl border border-white/15 bg-navy-950/85 px-3 py-2 text-xs font-medium text-white shadow-glow-sm backdrop-blur-md sm:flex">
              <Code2 className="h-3.5 w-3.5 text-blue-400" />
              <span>C# / Web API</span>
            </div>
            <div className="pointer-events-none absolute -right-4 top-1/2 hidden -translate-y-1/2 items-center gap-2 rounded-xl border border-white/15 bg-navy-950/85 px-3 py-2 text-xs font-medium text-white shadow-glow-sm backdrop-blur-md sm:flex">
              <Database className="h-3.5 w-3.5 text-violet-400" />
              <span>SQL Server</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
