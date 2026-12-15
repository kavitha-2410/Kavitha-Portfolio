import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, Eye, FolderGit2, Github, Layers, X } from 'lucide-react';
import { portfolioData, ProjectItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

type ProjectFilter = 'All' | 'JavaScript' | 'HTML & CSS';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories: ProjectFilter[] = ['All', 'JavaScript', 'HTML & CSS'];

  const filteredProjects =
    filter === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="border-b border-indigo-200/70 bg-white/60 py-16 sm:py-20 dark:border-indigo-500/20 dark:bg-[#090D22]/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-violet-700 dark:text-cyan-300">Projects</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
                Selected web development projects
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by technology"
              className="glass-surface inline-flex flex-wrap items-center gap-1 rounded-xl border border-indigo-200/80 p-1 dark:border-indigo-400/20"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all ${
                    filter === cat
                      ? 'accent-gradient-bg text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {cat === 'All' ? 'All Projects' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="glass-surface group flex flex-col overflow-hidden rounded-2xl border border-indigo-200/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/70 hover:shadow-[0_18px_40px_-14px_rgba(124,58,237,0.35)] dark:border-indigo-400/20 dark:hover:border-cyan-400/50 dark:hover:shadow-[0_18px_40px_-14px_rgba(34,211,238,0.22)]"
              >
                {/* Project Visual Preview */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect details for ${project.title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-indigo-200/70 bg-slate-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-indigo-500/20 dark:bg-[#0D132E]"
                >
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(project.id)}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="accent-gradient-bg flex h-full w-full flex-col items-center justify-center p-6 text-white">
                      <Layers className="h-8 w-8 opacity-90" aria-hidden="true" />
                      <span className="mt-2 font-display text-lg font-semibold">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A19]/75 via-[#070A19]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="glass-surface absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg border border-white/30 px-3 py-1.5 text-xs font-semibold text-slate-950 opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100 dark:text-white">
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Case Study</span>
                  </span>
                </button>

                {/* Project Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-violet-700 dark:text-cyan-300">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-600 dark:text-indigo-200/80">
                        {project.technologies.join(' / ')}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.shortDescription}
                    </p>

                    <div className="mt-5 space-y-3 border-t border-indigo-100 pt-4 text-sm dark:border-indigo-500/20">
                      <div>
                        <span className="font-semibold text-slate-950 dark:text-white">
                          Problem:{' '}
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">
                          {project.problemStatement}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-950 dark:text-white">
                          Solution:{' '}
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">
                          {project.solution}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-indigo-100 pt-5 dark:border-indigo-500/20">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="accent-gradient-bg inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-6px_rgba(99,102,241,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap shrink-0"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Details</span>
                    </button>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-indigo-200 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap shrink-0 dark:border-indigo-400/25 dark:bg-[#0E1535] dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-indigo-200 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap shrink-0 dark:border-indigo-400/25 dark:bg-[#0E1535] dark:text-slate-200 dark:hover:border-violet-400/60 dark:hover:text-violet-300"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Project Detail Popup Modal */}
      {selectedProject &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050816]/80 p-4 backdrop-blur-sm"
          >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-2xl dark:border-indigo-400/25 dark:bg-[#0B1028]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-indigo-100 px-6 py-4 dark:border-indigo-500/20">
              <div>
                <p className="text-xs font-semibold text-violet-700 dark:text-cyan-300">
                  {selectedProject.category} · {selectedProject.technologies.join(' / ')}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl font-bold text-slate-950 sm:text-2xl dark:text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200 text-slate-600 transition-colors hover:bg-indigo-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-indigo-400/25 dark:text-slate-300 dark:hover:bg-indigo-950/60 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-6">
              <div className="overflow-hidden rounded-xl border border-indigo-100 bg-slate-100 dark:border-indigo-500/20 dark:bg-[#080C20]">
                {!failedImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(selectedProject.id)}
                    className="max-h-[340px] w-full object-cover"
                  />
                ) : (
                  <div className="accent-gradient-bg flex h-56 items-center justify-center text-white">
                    <FolderGit2 className="h-10 w-10" aria-hidden="true" />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 dark:border-indigo-500/20 dark:bg-[#101738]/70">
                  <h4 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                    Problem Statement
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedProject.problemStatement}
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 dark:border-indigo-500/20 dark:bg-[#101738]/70">
                  <h4 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                    Implemented Solution
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                  Main Features
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {selectedProject.mainFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="accent-gradient-bar mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-indigo-100 pt-4 text-sm dark:border-indigo-500/20">
                <span className="font-semibold text-slate-950 dark:text-white">
                  Technologies Used:{' '}
                </span>
                <span className="text-slate-600 dark:text-slate-300">
                  {selectedProject.technologies.join(' · ')}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-indigo-100 bg-indigo-50/40 px-6 py-4 dark:border-indigo-500/20 dark:bg-[#080C20]">
              <div className="flex flex-wrap items-center gap-3">
                {selectedProject.liveDemoUrl && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-gradient-bg inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                )}

                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-indigo-50 dark:border-indigo-400/25 dark:bg-[#101738] dark:text-slate-100 dark:hover:bg-indigo-950"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View GitHub Profile</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex min-h-[40px] items-center rounded-xl border border-indigo-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-indigo-50 dark:border-indigo-400/25 dark:text-slate-300 dark:hover:bg-indigo-950"
              >
                Close
              </button>
            </div>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
};
