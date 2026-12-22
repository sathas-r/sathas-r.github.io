import { motion } from 'framer-motion';
import {
  Code2,
  CreditCard,
  Database,
  Globe,
  MessageSquareText,
  Monitor,
  Plug,
  Presentation,
} from 'lucide-react';
import { SERVICES } from '../data/portfolio';
import type { ServiceItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

const SERVICE_ICONS: Record<ServiceItem['icon'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  monitor: Monitor,
  database: Database,
  plug: Plug,
  creditCard: CreditCard,
  messageSquare: MessageSquareText,
  presentation: Presentation,
};

export function Services() {
  return (
    <section id="services" className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What I Do"
          title="Services &"
          highlight="Capabilities"
          description="Development services tailored for businesses, startups, and teams seeking dependable delivery."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="surface-card surface-card-hover group p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/20 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-indigo-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 dark:border-indigo-400/20 dark:from-blue-500/20 dark:to-violet-500/20 dark:text-indigo-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
