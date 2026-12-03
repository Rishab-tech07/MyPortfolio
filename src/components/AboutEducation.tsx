import { GraduationCap, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION } from '../data/portfolioData';

export default function AboutEducation() {
  return (
    <section id="about" className="py-16 sm:py-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: About Me */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-blue-400 mb-3">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>01. About Me</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Bridging reliable software engineering with structured data pipelines.
            </h2>

            <div className="mt-6 space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              <p>
                I hold a Bachelor of Technology in Computer Science and Engineering from{' '}
                <span className="text-white font-medium">Lovely Professional University</span>{' '}
                (August 2022 – July 2026), where I built a strong foundation in algorithms,
                relational databases, and full-stack software engineering.
              </p>
              <p>
                My technical focus spans backend and web application development, ETL data
                warehousing, and automated software testing. Through intensive industry trainings
                with <span className="text-white font-medium">Accenture</span> (Informatica
                PowerCenter ETL) and <span className="text-white font-medium">Cognizant</span>{' '}
                (Java &amp; Selenium WebDriver automation), I have gained hands-on experience
                designing end-to-end data integrations and maintainable test frameworks.
              </p>
              <p>
                Whether writing optimized SQL queries, developing Spring Boot and React
                applications, or solving algorithmic challenges across LeetCode and GeeksforGeeks,
                I am committed to continuous learning and building dependable, practical solutions.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Education */}
          <motion.div
            id="education"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-indigo-400 mb-3">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Academic Background</span>
            </div>

            <h3 className="font-display text-2xl font-bold tracking-tight text-white mb-6">
              Education
            </h3>

            <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0E121D]">
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="p-6 transition-colors hover:bg-white/[0.02]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base sm:text-lg font-semibold text-white">
                      {edu.institution}
                    </h4>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {edu.duration}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm text-slate-300">{edu.degree}</p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                    <span>{edu.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-blue-300 font-medium tabular-nums">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
