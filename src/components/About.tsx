import { motion } from 'framer-motion';
import { CheckCircle2, GraduationCap, Languages } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolio';
import {
  calculateExperienceBreakdown,
  formatDuration,
} from '../utils/experience';
import { SectionHeading } from './SectionHeading';

export function About() {
  const { fullTimeMonths, internshipMonths, fullTimeSinceLabel } =
    calculateExperienceBreakdown(EXPERIENCES);
  const fullTimeText = formatDuration(fullTimeMonths);
  const internshipNote =
    internshipMonths > 0 ? ` + ${formatDuration(internshipMonths)} intern` : '';
  const internshipProse =
    internshipMonths > 0
      ? ` (plus a ${formatDuration(internshipMonths)} internship)`
      : '';

  const dynamicParagraphs = PROFILE.aboutParagraphs.map((paragraph, idx) =>
    idx === 0
      ? paragraph.replace('{EXP_TEXT}', `${fullTimeText} of full-time experience${internshipProse}`)
      : paragraph
  );

  const highlights = PROFILE.aboutHighlights.map((item) =>
    item.label === 'Experience'
      ? {
          ...item,
          value: fullTimeText,
          detail: `Since ${fullTimeSinceLabel}${internshipNote}`,
        }
      : item
  );

  return (
    <section id="about" className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Bridging"
          highlight="Engineering & Business"
          description="Combining full-stack software development with client communication, IT product promotion, and student engagement."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="surface-card min-w-0 p-7 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Reliable systems built for day-to-day business use
            </h3>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              {dynamicParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 border-t border-slate-200/80 pt-6 dark:border-white/[0.08]">
              <p className="mb-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
                What I bring to teams &amp; clients
              </p>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {PROFILE.coreStrengths.map((strength) => (
                  <li
                    key={strength}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Highlights + Education + Languages */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="surface-card surface-card-hover p-5"
                >
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="surface-card p-6"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-indigo-600 dark:from-blue-500/20 dark:to-violet-500/20 dark:text-indigo-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Education
                  </p>
                  <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {PROFILE.education.degree}
                  </h4>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {PROFILE.education.institution}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {PROFILE.education.location} · {PROFILE.education.period}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Languages Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="surface-card p-6"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-indigo-600 dark:from-blue-500/20 dark:to-violet-500/20 dark:text-indigo-300">
                  <Languages className="h-5 w-5" />
                </div>
                <div className="w-full">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Languages
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {PROFILE.languages.map((lang) => (
                      <div
                        key={lang.name}
                        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-white/[0.08] dark:bg-white/[0.03]"
                      >
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {lang.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {lang.level}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
