import { Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { TRAININGS } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2 text-xs font-medium text-blue-400 mb-3">
            <Briefcase className="w-4 h-4" aria-hidden="true" />
            <span>04. Training &amp; Experience</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
            Industry-aligned technical training in ETL pipelines and QA automation.
          </h2>
        </div>

        {/* Chronological Timeline */}
        <div className="relative pl-6 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-blue-500/70 before:via-indigo-500/40 before:to-transparent">
          {TRAININGS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Timeline Node Marker */}
              <span
                aria-hidden="true"
                className="absolute -left-6 sm:-left-8 top-6 w-3.5 h-3.5 rounded-full bg-[#07080D] border-2 border-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.7)]"
              />

              <div className="rounded-2xl border border-white/10 bg-[#0E121D] p-6 sm:p-8 transition-colors hover:border-blue-500/35">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="font-semibold text-blue-400">{item.organization}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.focus}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>

                  <span className="font-mono text-xs text-slate-300 tabular-nums shrink-0">
                    {item.duration}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-300 leading-relaxed">
                  {item.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-blue-400 mt-0.5" aria-hidden="true">
                        –
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-white/10 text-xs font-mono text-slate-400">
                  {item.technologies.join(' · ')}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
