import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Camera, GraduationCap, Handshake, MapPin } from 'lucide-react';
import { EVENT_PHOTOS, EXPERIENCES } from '../data/portfolio';
import {
  calculateExperienceBreakdown,
  calculateRoleMonths,
  formatDuration,
} from '../utils/experience';
import { EventLightbox } from './EventLightbox';
import { SectionHeading } from './SectionHeading';

const FEATURED_EVENTS = EVENT_PHOTOS.filter((photo) => photo.featured);

export function Experience() {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const { fullTimeMonths, internshipMonths, fullTimeSinceLabel } =
    calculateExperienceBreakdown(EXPERIENCES);
  const fullTimeLabel = formatDuration(fullTimeMonths);
  const internshipLabel = formatDuration(internshipMonths);

  const openPhotoById = (id: string) => {
    const idx = EVENT_PHOTOS.findIndex((p) => p.id === id);
    if (idx !== -1) setActivePhotoIndex(idx);
  };

  return (
    <section
      id="experience"
      className="relative border-y border-slate-200/70 bg-slate-100/60 py-14 sm:py-16 dark:border-white/[0.06] dark:bg-navy-900/40"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Career"
          highlight="Timeline"
          description="Roles and responsibilities spanning software engineering, client relations, product demonstrations, and college outreach."
        />

        {/* Auto-calculated Full-Time Experience Pill */}
        <div className="-mt-4 mb-7 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            <span>Full-Time Experience: {fullTimeLabel}</span>
            {internshipMonths > 0 && (
              <>
                <span className="text-emerald-500/60">•</span>
                <span className="text-indigo-700 dark:text-indigo-300">
                  + {internshipLabel} Internship
                </span>
              </>
            )}
            <span className="text-emerald-500/60">•</span>
            <span className="font-normal text-slate-600 dark:text-slate-300">
              Since {fullTimeSinceLabel} (auto-updated)
            </span>
          </div>
        </div>

        <div className="relative">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-blue-500 via-indigo-500/70 to-violet-500/20 sm:left-6"
          />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative pl-11 sm:pl-14"
              >
                {/* Timeline Node */}
                <div
                  className={`absolute left-[9px] top-5 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 sm:left-[17px] ${
                    exp.current
                      ? 'bg-gradient-to-r from-blue-500 to-violet-500 ring-indigo-500/25'
                      : 'bg-indigo-400 ring-slate-100 dark:bg-indigo-400 dark:ring-navy-950'
                  }`}
                />

                <div className="surface-card surface-card-hover p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-400/30 dark:text-emerald-300">
                            Current
                          </span>
                        )}
                        {exp.isInternship && (
                          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:border-amber-400/30 dark:text-amber-300">
                            Internship
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-col gap-0.5 text-xs text-slate-500 sm:items-end dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                        {exp.period}
                      </span>
                      <span className="inline-flex flex-wrap items-center gap-1.5 sm:justify-end">
                        <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-700 dark:border-indigo-400/25 dark:text-indigo-300">
                          {formatDuration(calculateRoleMonths(exp))}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </span>
                    </div>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {exp.summary}
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-snug text-slate-700 dark:text-slate-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Compact Additional Responsibilities: Sales, Client Relations & Outreach */}
                  {exp.clientSalesHighlights && exp.clientSalesHighlights.length > 0 && (
                    <div className="mt-4 rounded-xl border border-indigo-500/20 bg-indigo-500/[0.05] p-4 dark:border-indigo-400/20 dark:bg-indigo-500/[0.07]">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                        <Handshake className="h-3.5 w-3.5" />
                        Additional Responsibilities · Sales, Client Relations &amp; Student Interaction
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {exp.clientSalesHighlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-200"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-indigo-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      {exp.outreachColleges && exp.outreachColleges.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-indigo-500/15 pt-2.5 dark:border-white/[0.08]">
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            <GraduationCap className="h-3 w-3 text-indigo-400" />
                            Campus Outreach:
                          </span>
                          {exp.outreachColleges.map((college) => (
                            <span
                              key={college}
                              className="rounded-md border border-indigo-500/20 bg-white/70 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-navy-900/70 dark:text-slate-300"
                            >
                              {college}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Compact 1-Row Event Photo Gallery Strip (Click to inspect all 9) */}
                      {exp.current && FEATURED_EVENTS.length > 0 && (
                        <div className="mt-3 border-t border-indigo-500/15 pt-3 dark:border-white/[0.08]">
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                              <Camera className="h-3 w-3" />
                              College Event Highlights
                            </span>
                            <button
                              type="button"
                              onClick={() => setActivePhotoIndex(0)}
                              className="text-[11px] font-semibold text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-300 dark:hover:text-indigo-200"
                            >
                              View all {EVENT_PHOTOS.length} photos →
                            </button>
                          </div>
                          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                            {FEATURED_EVENTS.map((photo) => (
                              <button
                                key={photo.id}
                                type="button"
                                onClick={() => openPhotoById(photo.id)}
                                className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200/80 bg-navy-950 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 dark:border-white/10"
                                title={`${photo.eventTitle} — ${photo.college}`}
                              >
                                <img
                                  src={photo.src}
                                  alt={`${photo.eventTitle} at ${photo.college}`}
                                  loading="lazy"
                                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                                <span className="absolute inset-x-1 bottom-1 truncate text-left text-[9px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                                  {photo.location.split(',')[0]}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {exp.relatedProjects && exp.relatedProjects.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-3 dark:border-white/[0.08]">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Key Systems:
                      </span>
                      {exp.relatedProjects.map((name) => (
                        <a
                          key={name}
                          href="#projects"
                          className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700 transition-colors hover:bg-indigo-500/20 dark:border-indigo-400/25 dark:text-indigo-300"
                        >
                          {name}
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <EventLightbox
        photos={EVENT_PHOTOS}
        activeIndex={activePhotoIndex}
        onClose={() => setActivePhotoIndex(null)}
        onChangeIndex={setActivePhotoIndex}
      />
    </section>
  );
}
