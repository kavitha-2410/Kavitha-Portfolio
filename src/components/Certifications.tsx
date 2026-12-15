import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, ExternalLink, Eye, X } from 'lucide-react';
import { CertificationItem, portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const Certifications: React.FC = () => {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCert]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const modalContent =
    activeCert && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCert.title} certificate`}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050816]/85 p-4 sm:p-6 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setActiveCert(null)}
              aria-label="Close certificate view"
              className="fixed top-4 right-4 z-[10000] inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0B1028]/90 text-white shadow-lg transition-colors hover:bg-white hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] max-w-5xl items-center justify-center"
            >
              {!failedImages[activeCert.id] ? (
                <img
                  src={activeCert.image}
                  alt={activeCert.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed(activeCert.id)}
                  className="max-h-[88vh] w-auto max-w-full rounded-xl bg-white object-contain shadow-2xl"
                />
              ) : (
                <div className="rounded-xl border border-indigo-200 bg-white p-8 text-center dark:border-indigo-400/20 dark:bg-[#0B1028]">
                  <Award className="mx-auto h-10 w-10 text-violet-600 dark:text-cyan-300" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-slate-950 dark:text-white">
                    {activeCert.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {activeCert.issuer}
                  </p>
                </div>
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <section
      id="certifications"
      className="border-b border-indigo-200/70 bg-[#F6F7FC]/80 py-16 sm:py-20 dark:border-indigo-500/20 dark:bg-[#070A19]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-300">
              Certifications
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
              Verified credentials and bootcamps
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {portfolioData.certifications.map((cert) => (
              <article
                key={cert.id}
                className="glass-surface group flex flex-col overflow-hidden rounded-2xl border border-indigo-200/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/70 hover:shadow-[0_16px_36px_-14px_rgba(124,58,237,0.32)] dark:border-indigo-400/20 dark:hover:border-cyan-400/50"
              >
                {/* Uncropped Certificate Thumbnail Preview */}
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  aria-label={`View ${cert.title} certificate`}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-indigo-200/70 bg-white p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-indigo-500/20 dark:bg-white"
                >
                  {!failedImages[cert.id] ? (
                    <img
                      src={cert.image}
                      alt={cert.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(cert.id)}
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-indigo-50 p-6 text-slate-700">
                      <Award className="h-8 w-8 text-violet-600" aria-hidden="true" />
                      <span className="mt-2 font-display text-sm font-semibold text-center">
                        {cert.title}
                      </span>
                    </div>
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-violet-700 dark:text-cyan-300">
                        {cert.issuer}
                      </span>
                      {cert.issueDate && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">Issued {cert.issueDate}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-1.5 font-display text-lg font-bold text-slate-950 dark:text-white">
                      {cert.title}
                    </h3>

                    {cert.collaboration && (
                      <p className="mt-1 text-xs text-slate-500 dark:text-indigo-200/70">
                        {cert.collaboration}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {cert.details}
                    </p>

                    {cert.certificateNo && (
                      <p className="mt-3 text-xs font-medium text-slate-500 tabular-nums dark:text-indigo-200/70">
                        Certificate ID: <span className="font-mono">{cert.certificateNo}</span>
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-indigo-100 pt-4 dark:border-indigo-500/20">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="accent-gradient-bg inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap shrink-0"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-indigo-200 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap shrink-0 dark:border-indigo-400/25 dark:bg-[#0E1535] dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Verify</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>

      {modalContent}
    </section>
  );
};
