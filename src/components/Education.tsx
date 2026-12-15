import React from 'react';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="border-b border-indigo-200/70 bg-white/60 py-16 sm:py-20 dark:border-indigo-500/20 dark:bg-[#090D22]/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-300">Education</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
              Academic timeline
            </h2>
          </div>

          <div className="relative mt-10 pl-7 sm:pl-9">
            <div
              aria-hidden="true"
              className="accent-gradient-bar absolute top-2 bottom-2 left-2.5 w-0.5 rounded-full opacity-50 sm:left-3"
            />

            <div className="space-y-6">
              {portfolioData.education.map((edu) => (
                <article
                  key={edu.id}
                  className="glass-surface relative rounded-2xl border border-indigo-200/80 p-6 shadow-sm transition-all duration-200 hover:border-violet-400/60 hover:shadow-[0_12px_30px_-12px_rgba(99,102,241,0.28)] dark:border-indigo-400/20 dark:hover:border-cyan-400/40"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[1.625rem] flex h-5 w-5 items-center justify-center rounded-full border-2 border-violet-500 bg-white sm:-left-[1.95rem] dark:border-cyan-400 dark:bg-[#0B1028]"
                  >
                    <span className="accent-gradient-bg h-2 w-2 rounded-full" />
                  </span>

                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-indigo-200/80">
                        <GraduationCap
                          className="h-3.5 w-3.5 text-violet-600 dark:text-cyan-300"
                          aria-hidden="true"
                        />
                        <span>{edu.institution}</span>
                        {edu.location && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{edu.location}</span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-1.5 font-display text-lg font-bold text-slate-950 sm:text-xl dark:text-white">
                        {edu.degree}
                      </h3>

                      {edu.department && (
                        <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                          {edu.department}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm tabular-nums sm:text-right">
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        {edu.duration}
                      </span>
                      {edu.scoreLabel && edu.scoreValue && (
                        <span className="font-semibold text-violet-700 dark:text-cyan-300">
                          {edu.scoreLabel}: {edu.scoreValue}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {edu.details}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
