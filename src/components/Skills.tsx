import React, { useEffect, useRef, useState } from 'react';
import { Code2, Database, Layout, Wrench } from 'lucide-react';
import { portfolioData, SkillCategory } from '../data/portfolioData';
import { Reveal } from './Reveal';

type FilterId = 'all' | SkillCategory['id'];

const CATEGORY_ICONS: Record<SkillCategory['id'], React.ReactNode> = {
  frontend: <Layout className="h-4 w-4" aria-hidden="true" />,
  programming: <Code2 className="h-4 w-4" aria-hidden="true" />,
  database: <Database className="h-4 w-4" aria-hidden="true" />,
  tools: <Wrench className="h-4 w-4" aria-hidden="true" />,
};

export const Skills: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<FilterId>('all');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [barsVisible, setBarsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setBarsVisible(true);
      return;
    }

    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setBarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const visibleCategories =
    selectedFilter === 'all'
      ? portfolioData.skillCategories
      : portfolioData.skillCategories.filter((cat) => cat.id === selectedFilter);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="border-b border-indigo-200/70 bg-white/60 py-16 sm:py-20 dark:border-indigo-500/20 dark:bg-[#090D22]/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-violet-700 dark:text-cyan-300">
                Technical Skills
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
                Core technologies and engineering toolkit
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="glass-surface inline-flex flex-wrap items-center gap-1 rounded-xl border border-indigo-200/80 p-1 dark:border-indigo-400/20"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedFilter === 'all'}
                onClick={() => setSelectedFilter('all')}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all ${
                  selectedFilter === 'all'
                    ? 'accent-gradient-bg text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                All Categories
              </button>
              {portfolioData.skillCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedFilter === category.id}
                  onClick={() => setSelectedFilter(category.id)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all ${
                    selectedFilter === category.id
                      ? 'accent-gradient-bg text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {category.title
                    .replace(' Development', '')
                    .replace(' Technologies', '')
                    .replace(' & Platforms', '')}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleCategories.map((category) => (
              <article
                key={category.id}
                className="glass-surface rounded-2xl border border-indigo-200/70 p-6 shadow-sm transition-all duration-200 hover:border-violet-400/60 hover:shadow-[0_12px_32px_-12px_rgba(99,102,241,0.28)] dark:border-indigo-400/20 dark:hover:border-cyan-400/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5 text-slate-950 dark:text-white">
                      <span className="accent-gradient-bg inline-flex h-8 w-8 items-center justify-center rounded-lg text-white shadow-xs">
                        {CATEGORY_ICONS[category.id]}
                      </span>
                      <h3 className="font-display text-lg font-semibold">{category.title}</h3>
                    </div>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      {category.summary}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap shrink-0 dark:text-indigo-200/70">
                    {category.items.length} {category.items.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {category.items.map((skill) => {
                    const isFocused = activeSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setActiveSkill(isFocused ? null : skill.name)}
                        className={`w-full rounded-xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                          isFocused
                            ? 'border-violet-500 bg-violet-50/70 shadow-sm dark:border-cyan-400/70 dark:bg-indigo-950/60'
                            : 'border-indigo-100 bg-white/75 hover:border-violet-300 dark:border-indigo-400/15 dark:bg-[#0D1430]/75 dark:hover:border-indigo-400/40'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-sm font-semibold text-slate-950 dark:text-white">
                            {skill.name}
                          </span>
                          <span className="text-xs font-semibold text-violet-700 tabular-nums dark:text-cyan-300">
                            {skill.level}%
                          </span>
                        </div>

                        <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-300">
                          {skill.context}
                        </p>

                        {/* Animated Skill Progress Bar */}
                        <div
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/90 dark:bg-slate-800"
                        >
                          <div
                            className="accent-gradient-bar h-full origin-left rounded-full transition-transform duration-700 ease-out"
                            style={{
                              transform: barsVisible ? `scaleX(${skill.level / 100})` : 'scaleX(0)',
                            }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
