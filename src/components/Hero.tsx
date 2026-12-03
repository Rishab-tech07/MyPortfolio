import { ArrowRight, Download, Mail, Github, Linkedin, Code2, Database, TestTube2, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

const FOCUS_DOMAINS = [
  {
    icon: Code2,
    title: 'Software Development',
    detail: 'Java, C++, Spring Boot, React.js, TypeScript, Express.js',
  },
  {
    icon: Database,
    title: 'Data & ETL Engineering',
    detail: 'Informatica PowerCenter 10.5, Oracle DB, MySQL, PostgreSQL, Tableau',
  },
  {
    icon: TestTube2,
    title: 'Automation Testing & CI/CD',
    detail: 'Selenium WebDriver, TestNG, Maven, Cucumber BDD, Jenkins',
  },
  {
    icon: GraduationCap,
    title: 'B.Tech Computer Science',
    detail: 'Lovely Professional University (2022 – 2026) · CGPA 7.61',
  },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24">
      {/* Subtle architectural ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-gradient-to-tr from-blue-600/15 via-indigo-600/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Primary Editorial Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-blue-400 tracking-wide mb-4">
              {PROFILE.tagline}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-white text-balance">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {PROFILE.intro}
            </p>

            {/* Primary & Secondary Action Controls */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_8px_28px_-8px_rgba(59,130,246,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeDownloadName}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-100 bg-[#121622] hover:bg-[#191F30] border border-white/15 hover:border-blue-400/40 rounded-xl transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Download className="w-4 h-4 text-blue-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-300 hover:text-white border border-white/10 hover:border-white/25 rounded-xl transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Mail className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Profile Links */}
            <div className="mt-7 flex items-center gap-5 pt-6 border-t border-white/10">
              <span className="text-xs font-medium text-slate-400">Connect</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rishab Kumar on GitHub"
                className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-md px-1.5 py-1"
              >
                <Github className="w-4 h-4 text-blue-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rishab Kumar on LinkedIn"
                className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-md px-1.5 py-1"
              >
                <Linkedin className="w-4 h-4 text-blue-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Engineering Focus Card (No Portrait Photo) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full rounded-2xl border border-white/10 bg-[#0E121D] shadow-[0_24px_60px_-20px_rgba(37,99,235,0.25)] flex flex-col justify-between overflow-hidden">
              <div className="px-6 py-5 border-b border-white/10 bg-gradient-to-r from-blue-600/10 via-indigo-600/5 to-transparent">
                <div className="text-xs font-medium text-blue-400">Profile Summary</div>
                <div className="mt-1 font-display text-lg font-bold text-white">
                  Core Engineering Focus
                </div>
              </div>

              <div className="divide-y divide-white/10 flex-1 flex flex-col justify-center">
                {FOCUS_DOMAINS.map((domain) => {
                  const Icon = domain.icon;
                  return (
                    <div key={domain.title} className="px-6 py-4 flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-400/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-blue-400" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white">{domain.title}</div>
                        <div className="text-xs text-slate-400 mt-1 leading-relaxed">
                          {domain.detail}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Metrics Strip Below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/10 bg-[#0E121D] p-5 transition-colors hover:border-blue-500/35"
            >
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-slate-200">{metric.label}</div>
              <div className="mt-1 text-xs text-slate-400">{metric.subtext}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
