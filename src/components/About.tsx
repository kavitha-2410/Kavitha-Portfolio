import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const About: React.FC = () => {
  const { about, education, experience } = portfolioData;
  const primaryDegree = education[0];
  const primaryExperience = experience[0];

  return (
    <section
      id="about"
      className="border-b border-indigo-200/70 bg-[#F6F7FC]/80 py-16 sm:py-20 dark:border-indigo-500/20 dark:bg-[#070A19]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-300">About</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
              Engineering responsive web experiences from foundation to deployment
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Background, Interests & Strengths */}
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="border-t border-indigo-200/80 pt-6 dark:border-indigo-500/20">
                <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                  Core Strengths
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {about.strengths.map((strength) => (
                    <li key={strength} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="accent-gradient-bar mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      />
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Structured Glassmorphic Profile Summary Card */}
            <div className="lg:col-span-5">
              <div className="glass-surface rounded-2xl border border-indigo-200/80 p-6 shadow-sm sm:p-7 dark:border-indigo-400/20">
                <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                  Profile Summary
                </h3>

                <dl className="mt-5 divide-y divide-indigo-100 text-sm dark:divide-indigo-500/20">
                  <div className="py-3.5 first:pt-0">
                    <dt className="text-xs font-medium text-violet-700 dark:text-cyan-300">
                      Academic Program
                    </dt>
                    <dd className="mt-1 font-medium text-slate-950 dark:text-white">
                      {primaryDegree.degree}
                    </dd>
                    <dd className="mt-0.5 text-xs text-slate-600 tabular-nums dark:text-slate-300">
                      {primaryDegree.institution} · {primaryDegree.duration} · CGPA {primaryDegree.scoreValue}
                    </dd>
                  </div>

                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-violet-700 dark:text-cyan-300">
                      Recent Internship
                    </dt>
                    <dd className="mt-1 font-medium text-slate-950 dark:text-white">
                      {primaryExperience.role} — {primaryExperience.organization}
                    </dd>
                    <dd className="mt-0.5 text-xs text-slate-600 tabular-nums dark:text-slate-300">
                      {primaryExperience.duration}
                    </dd>
                  </div>

                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-violet-700 dark:text-cyan-300">
                      Development Focus
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-800 dark:text-slate-200">
                      {about.technicalInterests.map((interest, idx) => (
                        <React.Fragment key={interest}>
                          <span>{interest}</span>
                          {idx < about.technicalInterests.length - 1 && (
                            <span aria-hidden="true" className="text-indigo-400">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </dd>
                  </div>

                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-violet-700 dark:text-cyan-300">
                      Career Objective
                    </dt>
                    <dd className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                      {about.careerObjective}
                    </dd>
                  </div>

                  <div className="py-3.5 last:pb-0">
                    <dt className="text-xs font-medium text-violet-700 dark:text-cyan-300">
                      Languages
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-800 dark:text-slate-200">
                      {about.languages.map((lang) => (
                        <span key={lang.language}>
                          <strong className="font-semibold text-slate-950 dark:text-white">
                            {lang.language}
                          </strong>{' '}
                          <span className="text-slate-500 dark:text-slate-400">
                            ({lang.proficiency})
                          </span>
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
