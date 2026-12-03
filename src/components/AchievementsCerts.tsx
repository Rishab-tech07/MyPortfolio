import { useEffect, useRef, useState } from 'react';
import { Trophy, Award } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';

function AnimatedCounter({
  target,
  suffix,
  displayText,
}: {
  target: number;
  suffix: string;
  displayText?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (displayText || !inView) return;
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    let rafId = 0;
    const duration = 850;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, displayText, prefersReducedMotion]);

  return (
    <div ref={ref} className="font-mono text-3xl sm:text-4xl font-bold text-white tabular-nums">
      {displayText ? displayText : `${count}${suffix}`}
    </div>
  );
}

export default function AchievementsCerts() {
  return (
    <section id="achievements" className="py-16 sm:py-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-20">
        {/* Achievements */}
        <div>
          <div className="max-w-2xl mb-10">
            <div className="flex items-center gap-2 text-xs font-medium text-blue-400 mb-3">
              <Trophy className="w-4 h-4" aria-hidden="true" />
              <span>05. Achievements</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Algorithmic problem solving and academic community contributions.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACHIEVEMENTS.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-white/10 bg-[#0E121D] p-6 transition-colors hover:border-blue-500/35 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-medium text-blue-400 mb-3">{stat.platform}</div>
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    displayText={stat.displayText}
                  />
                  <h3 className="mt-2 font-display text-base font-semibold text-slate-100">
                    {stat.label}
                  </h3>
                </div>
                <p className="mt-3 pt-3 border-t border-white/10 text-xs text-slate-400 leading-relaxed">
                  {stat.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div id="certifications">
          <div className="max-w-2xl mb-10">
            <div className="flex items-center gap-2 text-xs font-medium text-indigo-400 mb-3">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>06. Certifications</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Verified credentials across testing, data analytics, and algorithms.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-white/10 bg-[#0E121D] p-6 transition-colors hover:border-indigo-500/35 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
                    <span className="font-semibold text-indigo-300">{cert.issuer}</span>
                    <span className="font-mono tabular-nums">{cert.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{cert.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{cert.focus}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
