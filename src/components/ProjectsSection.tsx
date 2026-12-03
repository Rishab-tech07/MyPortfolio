import { useState, useEffect } from 'react';
import {
  FolderGit2,
  Github,
  ExternalLink,
  Maximize2,
  X,
  Database,
  Server,
  BarChart2,
  Info,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

const PROJECT_FILTERS = ['All', 'Data & ETL', 'Full-Stack', 'Analytics'] as const;

function ProjectSchematic({ type }: { type: ProjectItem['schematicType'] }) {
  if (type === 'etl') {
    return (
      <div className="relative h-44 w-full bg-gradient-to-br from-[#0D1426] via-[#0B101D] to-[#11172A] p-5 flex flex-col justify-between overflow-hidden border-b border-white/10">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>INFORMATICA POWERCENTER 10.5</span>
          <span>OLTP → OLAP</span>
        </div>
        <div className="flex items-center justify-between gap-2 my-auto">
          <div className="flex-1 rounded-lg border border-blue-400/25 bg-blue-500/10 p-2.5 text-center">
            <Database className="w-4 h-4 text-blue-400 mx-auto mb-1" aria-hidden="true" />
            <div className="text-[11px] font-medium text-slate-200">Oracle OLTP</div>
            <div className="text-[10px] text-slate-400">CDR &amp; Invoices</div>
          </div>
          <div className="text-blue-400 font-mono text-xs" aria-hidden="true">
            →
          </div>
          <div className="flex-1 rounded-lg border border-indigo-400/30 bg-indigo-500/10 p-2.5 text-center">
            <div className="text-[11px] font-medium text-indigo-200">Transform</div>
            <div className="text-[10px] text-slate-400">Lookup · SeqGen</div>
          </div>
          <div className="text-indigo-400 font-mono text-xs" aria-hidden="true">
            →
          </div>
          <div className="flex-1 rounded-lg border border-purple-400/25 bg-purple-500/10 p-2.5 text-center">
            <Database className="w-4 h-4 text-purple-300 mx-auto mb-1" aria-hidden="true" />
            <div className="text-[11px] font-medium text-slate-200">Oracle OLAP</div>
            <div className="text-[10px] text-slate-400">Data Mart</div>
          </div>
        </div>
        <div className="text-[11px] text-slate-400 font-mono">
          Source Qualifier · Expression · Session Workflow
        </div>
      </div>
    );
  }

  if (type === 'fullstack') {
    return (
      <div className="relative h-44 w-full bg-gradient-to-br from-[#0D1322] via-[#0B0F1A] to-[#131428] p-5 flex flex-col justify-between overflow-hidden border-b border-white/10">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>FULL-STACK ARCHITECTURE</span>
          <span>VERCEL + SPRING</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 my-auto">
          <div className="rounded-lg border border-blue-400/25 bg-blue-500/10 p-3">
            <div className="text-[11px] font-semibold text-blue-300">Client UI</div>
            <div className="text-[10px] text-slate-300 mt-1">React + TS</div>
            <div className="text-[10px] text-slate-400">Bootstrap</div>
          </div>
          <div className="rounded-lg border border-indigo-400/25 bg-indigo-500/10 p-3">
            <Server className="w-3.5 h-3.5 text-indigo-300 mb-1" aria-hidden="true" />
            <div className="text-[11px] font-semibold text-indigo-200">API Tier</div>
            <div className="text-[10px] text-slate-300 mt-1">Spring Boot</div>
          </div>
          <div className="rounded-lg border border-purple-400/25 bg-purple-500/10 p-3">
            <Database className="w-3.5 h-3.5 text-purple-300 mb-1" aria-hidden="true" />
            <div className="text-[11px] font-semibold text-purple-200">Storage</div>
            <div className="text-[10px] text-slate-300 mt-1">PostgreSQL / MySQL</div>
          </div>
        </div>
        <div className="text-[11px] text-slate-400 font-mono">
          Modular Frontend · Optimized Query Retrieval
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full bg-gradient-to-br from-[#0D1422] via-[#0B101C] to-[#11192D] p-5 flex flex-col justify-between overflow-hidden border-b border-white/10">
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>TABLEAU ANALYTICS</span>
        <span>INDIA DATASET</span>
      </div>
      <div className="flex items-end gap-2 h-20 my-auto pt-2">
        {[32, 54, 45, 76, 92, 68, 84, 58, 42, 64, 78, 50].map((height, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-600/70 to-indigo-400/80"
            style={{ height: `${height}%` }}
            aria-hidden="true"
          />
        ))}
      </div>
      <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
        <span>Dual-Axis · Heatmaps · Geo Maps</span>
        <BarChart2 className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof PROJECT_FILTERS)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="py-16 sm:py-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-blue-400 mb-3">
              <FolderGit2 className="w-4 h-4" aria-hidden="true" />
              <span>03. Selected Projects</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Engineering data warehouses, full-stack apps, and analytical dashboards.
            </h2>
          </div>

          {/* Interactive Project Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#0E121D] border border-white/10"
          >
            {PROJECT_FILTERS.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#0E121D] overflow-hidden transition-all duration-200 hover:border-blue-500/40 hover:-translate-y-0.5"
            >
              <ProjectSchematic type={project.schematicType} />

              <div className="flex-1 p-6 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="text-blue-400 font-medium">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.duration}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-2 text-xs text-slate-400 leading-relaxed">
                  {project.highlights.slice(0, 2).map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5" aria-hidden="true">
                        –
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Unboxed Technology Metadata */}
                <div className="mt-5 pt-4 border-t border-white/10 text-xs text-slate-300 font-mono leading-relaxed">
                  {project.technologies.join(' · ')}
                </div>

                {/* Card Actions */}
                <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-sm"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Project Details</span>
                  </button>

                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={
                        project.isRepoPlaceholder
                          ? 'Links to GitHub profile — replace with direct project repo URL'
                          : 'View source on GitHub'
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-sm"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{project.isRepoPlaceholder ? 'GitHub Profile' : 'Code'}</span>
                    </a>

                    {project.liveUrl && (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-indigo-300 hover:text-indigo-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-sm"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Demo Link</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail & Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#0E121D] overflow-hidden shadow-2xl"
            >
              <ProjectSchematic type={selectedProject.schematicType} />

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="text-blue-400 font-medium">{selectedProject.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{selectedProject.duration}</span>
                    </div>
                    <h3
                      id="project-modal-title"
                      className="mt-1.5 font-display text-2xl font-bold text-white"
                    >
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="w-9 h-9 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div className="mt-5">
                  <h4 className="text-xs font-semibold text-slate-400 mb-3">
                    Implementation Highlights
                  </h4>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    {selectedProject.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-blue-400 font-bold mt-0.5" aria-hidden="true">
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <div className="text-xs text-slate-400 mb-1">Technologies Used</div>
                  <div className="text-xs sm:text-sm font-mono text-slate-200">
                    {selectedProject.technologies.join(' · ')}
                  </div>
                </div>

                {(selectedProject.isRepoPlaceholder || selectedProject.isLivePlaceholder) && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3.5 text-xs text-blue-200">
                    <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Placeholder link notice: Direct project repository / live deployment URLs
                      are not listed on the CV. Update <code className="font-mono">githubUrl</code>{' '}
                      or <code className="font-mono">liveUrl</code> in{' '}
                      <code className="font-mono">src/data/portfolioData.ts</code> before
                      publishing.
                    </span>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-lg transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open GitHub Profile</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white border border-white/10 rounded-lg transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
