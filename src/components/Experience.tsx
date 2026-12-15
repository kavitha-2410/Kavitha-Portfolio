import React from 'react';
import { Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="border-b border-indigo-200/70 bg-[#F6F7FC]/80 py-16 sm:py-20 dark:border-indigo-500/20 dark:bg-[#070A19]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-300">
              Experience &amp; Internship
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
              Industry internship experience
            </h2>
          </div>

          <div className="relative mt-10 pl-7 sm:pl-9">
            {/* Gradient Vertical Timeline Track */}
            <div
              aria-hidden="true"
              className="accent-gradient-bar absolute top-2 bottom-2 left-2.5 w-0.5 rounded-full opacity-50 sm:left-3"
            />

            <div className="space-y-8">
              {portfolioData.experience.map((item) => (
                <article
                  key={item.id}
                  className="glass-surface relative rounded-2xl border border-indigo-200/80 p-6 shadow-sm transition-all duration-200 hover:border-violet-400/60 hover:shadow-[0_14px_34px_-14px_rgba(99,102,241,0.3)] sm:p-8 dark:border-indigo-400/20 dark:hover:border-cyan-400/40"
                >
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className="absolute top-8 -left-[1.625rem] flex h-5 w-5 items-center justify-center rounded-full border-2 border-violet-500 bg-white sm:-left-[1.95rem] dark:border-cyan-400 dark:bg-[#0B1028]"
                  >
                    <span className="accent-gradient-bg h-2 w-2 rounded-full" />
                  </span>

                  <div className="flex flex-col justify-between gap-4 border-b border-indigo-100 pb-5 sm:flex-row sm:items-start dark:border-indigo-500/20">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-indigo-200/80">
                        <Briefcase className="h-3.5 w-3.5 text-violet-600 dark:text-cyan-300" aria-hidden="true" />
                        <span>{item.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.organization}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                        {item.role}
                      </h3>
                    </div>

                    <p className="text-sm font-semibold text-violet-700 tabular-nums whitespace-nowrap shrink-0 dark:text-cyan-300">
                      {item.duration}
                    </p>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {item.workDescription}
                  </p>

                  <div className="mt-6">
                    <h4 className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-indigo-200/70">
                      Key Responsibilities
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {item.responsibilities.map((resp) => (
                        <li key={resp} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="accent-gradient-bar mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-indigo-100 pt-4 dark:border-indigo-500/20">
                    <p className="text-xs font-medium text-slate-500 dark:text-indigo-200/70">
                      Skills Applied:{' '}
                      <span className="font-normal text-slate-700 dark:text-slate-200">
                        {item.skillsGained.join(' · ')}
                      </span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
