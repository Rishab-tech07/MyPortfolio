import { useState, type ComponentType } from 'react';
import { Code2, Database, BarChart3, Layers, Users, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  languages: Code2,
  databases: Database,
  tools: BarChart3,
  frameworks: Layers,
  'soft-skills': Users,
};

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'databases', label: 'Databases' },
  { id: 'tools', label: 'Data & BI' },
  { id: 'frameworks', label: 'Web & QA' },
  { id: 'soft-skills', label: 'Strengths' },
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="py-16 sm:py-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-blue-400 mb-3">
              <Cpu className="w-4 h-4" aria-hidden="true" />
              <span>02. Technical Stack</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Core languages, data platforms, and automation tooling.
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#0E121D] border border-white/10"
          >
            {FILTER_OPTIONS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Progress-Free Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const spanFull = activeCategory === 'all' && category.id === 'frameworks';

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-2xl border border-white/10 bg-[#0E121D] p-6 sm:p-7 transition-colors hover:border-blue-500/30 ${
                  spanFull ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">{category.subtitle}</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-blue-400" aria-hidden="true" />
                  </div>
                </div>

                <div
                  className={`mt-5 grid gap-x-6 gap-y-4 ${
                    spanFull
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="group">
                      <div className="text-sm font-semibold text-slate-100 group-hover:text-blue-300 transition-colors">
                        {skill.name}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5 leading-snug">
                        {skill.context}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
