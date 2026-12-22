import { motion } from 'framer-motion';
import {
  Database,
  Layout,
  Monitor,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PROFESSIONAL_SKILLS, SKILL_GROUPS } from '../data/portfolio';
import type { SkillGroup } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<SkillGroup['icon'], typeof Server> = {
  server: Server,
  database: Database,
  layout: Layout,
  shield: ShieldCheck,
  monitor: Monitor,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-y border-slate-200/70 bg-slate-100/60 py-14 sm:py-16 dark:border-white/[0.06] dark:bg-navy-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills & Competencies"
          title="Technical &"
          highlight="Client Skills"
          description="Core technologies plus client-facing communication, product promotion, and collaboration strengths."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICON_MAP[group.icon];
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="surface-card surface-card-hover group flex flex-col p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/20 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-indigo-600 transition-transform duration-300 group-hover:scale-105 dark:border-indigo-400/20 dark:from-blue-500/20 dark:to-violet-500/20 dark:text-indigo-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-[15px] font-bold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {group.description}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50/90 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 transition-colors group-hover:border-indigo-300/70 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-200 dark:group-hover:border-indigo-400/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Client Relations, Sales & Collaboration strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="surface-card mt-5 border-indigo-500/25 bg-indigo-500/[0.04] p-5 dark:border-indigo-400/25 dark:bg-indigo-500/[0.06]"
        >
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-indigo-600 dark:text-indigo-300">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Client Relations, IT Sales &amp; Student Interaction
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Connecting software development with product promotion, demos, counselling &amp; outreach
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {PROFESSIONAL_SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-indigo-500/25 bg-white/80 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-400/25 dark:bg-navy-900/70 dark:text-indigo-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
