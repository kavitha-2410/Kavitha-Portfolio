import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Download, FileDown, FileText, Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const {
    identity,
    contact,
    about,
    skillCategories,
    experience,
    projects,
    certifications,
    education,
  } = portfolioData;

  const titleOptions = useMemo(
    () => [
      identity.primaryTitle,
      ...identity.roles,
    ],
    [identity.primaryTitle, identity.roles]
  );

  const [selectedTitle, setSelectedTitle] = useState<string>(identity.primaryTitle);
  const [includeCertificateIds, setIncludeCertificateIds] = useState<boolean>(true);
  const [includeAdditionalStrengths, setIncludeAdditionalStrengths] = useState<boolean>(true);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const handleAfterPrint = () => {
      document.body.classList.remove('printing-resume');
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('afterprint', handleAfterPrint);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('printing-resume');
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [open, onClose]);

  const atsChecklist = useMemo(() => {
    return [
      { label: 'Single-column ATS parsing layout', passed: true },
      { label: 'Complete contact & portfolio links', passed: Boolean(contact.email && contact.phone) },
      { label: 'Education with CGPA & graduation dates', passed: education.length > 0 },
      { label: 'Quantified skills & project impact', passed: projects.length > 0 && skillCategories.length > 0 },
      { label: 'Zero decorative graphics or tables', passed: true },
    ];
  }, [contact.email, contact.phone, education.length, projects.length, skillCategories.length]);

  const handlePrintOrSavePdf = () => {
    document.body.classList.add('printing-resume');
    window.setTimeout(() => {
      window.print();
      window.setTimeout(() => {
        document.body.classList.remove('printing-resume');
      }, 400);
    }, 60);
  };

  const handleDownloadPlainText = () => {
    const lines: string[] = [
      identity.fullName.toUpperCase(),
      selectedTitle,
      `${contact.phone} | ${contact.email} | ${contact.linkedinDisplay} | ${contact.githubDisplay}`,
      '',
      'PROFESSIONAL SUMMARY',
      about.careerObjective,
      '',
      'EDUCATION',
      ...education.map((edu) => {
        const parts = [
          edu.degree,
          edu.institution,
          edu.location,
          edu.scoreLabel && edu.scoreValue ? `${edu.scoreLabel}: ${edu.scoreValue}` : '',
          edu.duration,
        ].filter(Boolean);
        return `- ${parts.join(' | ')}`;
      }),
      '',
      'TECHNICAL SKILLS',
      ...skillCategories.map(
        (cat) => `- ${cat.title}: ${cat.items.map((item) => item.name).join(', ')}`
      ),
      '',
      'INTERNSHIP EXPERIENCE',
      ...experience.flatMap((exp) => [
        `${exp.role} — ${exp.organization} (${exp.duration})`,
        ...exp.responsibilities.map((r) => `  * ${r}`),
      ]),
      '',
      'PROJECTS',
      ...projects.flatMap((proj) => [
        `${proj.title} (${proj.technologies.join(', ')})${
          proj.liveDemoUrl ? ` | Live Demo: ${proj.liveDemoUrl}` : ''
        }`,
        `  * Problem: ${proj.problemStatement}`,
        `  * Solution: ${proj.solution}`,
      ]),
      '',
      'CERTIFICATIONS',
      ...certifications.map(
        (cert) =>
          `- ${cert.title} — ${cert.issuer}${
            includeCertificateIds && cert.certificateNo ? ` (ID: ${cert.certificateNo})` : ''
          }${cert.issueDate ? ` [${cert.issueDate}]` : ''}`
      ),
      '',
      'ADDITIONAL INFORMATION',
      `- Languages: ${about.languages.map((l) => `${l.language} (${l.proficiency})`).join(', ')}`,
      ...(includeAdditionalStrengths
        ? [`- Core Strengths: ${about.strengths.join('; ')}`]
        : []),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'T-Kavitha-ATS-Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      id="resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-builder-title"
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050816]/80 p-2 sm:p-4 backdrop-blur-sm"
    >
      <div
        id="resume-modal-panel"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-2xl dark:border-indigo-400/25 dark:bg-[#0B1028]"
      >
        {/* Top Modal Bar (Hidden during print) */}
        <div
          id="resume-modal-chrome"
          className="border-b border-indigo-100 bg-white px-4 py-3.5 sm:px-6 dark:border-indigo-500/20 dark:bg-[#0B1028]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-violet-700 dark:text-cyan-300">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Portfolio-Synced A4 Format</span>
              </div>
              <h2
                id="resume-builder-title"
                className="font-display text-lg font-bold text-slate-950 sm:text-xl dark:text-white"
              >
                Dynamic ATS Resume Builder
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePrintOrSavePdf}
                className="accent-gradient-bg inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap shrink-0"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Print / Save ATS PDF</span>
              </button>

              <a
                href={identity.originalResumePdfUrl}
                download="T-Kavitha-Resume.pdf"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap shrink-0 dark:border-indigo-400/25 dark:bg-[#101738] dark:text-slate-100 dark:hover:bg-indigo-950"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Original PDF</span>
              </a>

              <button
                type="button"
                onClick={handleDownloadPlainText}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap shrink-0 dark:border-indigo-400/25 dark:bg-[#101738] dark:text-slate-200 dark:hover:bg-indigo-950"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ATS .TXT</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume builder"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200 text-slate-600 transition-colors hover:bg-indigo-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-indigo-400/25 dark:text-slate-300 dark:hover:bg-indigo-950 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Resume Options Toolbar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-indigo-100 pt-3 text-xs dark:border-indigo-500/20">
            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="ats-role-select" className="font-medium text-slate-600 dark:text-slate-300">
                Target Title:
              </label>
              <select
                id="ats-role-select"
                value={selectedTitle}
                onChange={(e) => setSelectedTitle(e.target.value)}
                className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-violet-500 focus:outline-none dark:border-indigo-400/25 dark:bg-[#101738] dark:text-slate-100"
              >
                {titleOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>

              <label className="inline-flex cursor-pointer items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={includeCertificateIds}
                  onChange={(e) => setIncludeCertificateIds(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-indigo-300 text-violet-600 focus:ring-violet-500"
                />
                <span>Show Certificate IDs</span>
              </label>

              <label className="inline-flex cursor-pointer items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={includeAdditionalStrengths}
                  onChange={(e) => setIncludeAdditionalStrengths(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-indigo-300 text-violet-600 focus:ring-violet-500"
                />
                <span>Include Key Strengths</span>
              </label>
            </div>

            <div className="hidden xl:flex items-center gap-3 text-slate-500 dark:text-indigo-200/75">
              {atsChecklist.slice(0, 3).map((item) => (
                <span key={item.label} className="inline-flex items-center gap-1">
                  <Check className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable A4 Live Preview Area */}
        <div
          id="resume-preview-scroll"
          className="flex-1 overflow-y-auto bg-slate-200/80 p-3 sm:p-6 md:p-8 dark:bg-[#070A19]"
        >
          {/* A4 Paper Sheet (Strictly light paper surface for accurate print & ATS preview) */}
          <article
            id="ats-resume-sheet"
            aria-label="ATS Resume A4 Preview"
            className="mx-auto w-full max-w-[210mm] rounded-sm border border-slate-300 bg-white px-6 py-7 text-slate-900 shadow-lg sm:px-10 sm:py-9 print:border-none print:shadow-none"
          >
            {/* 1. Header: Full Name, Professional Title, Contact Details */}
            <header className="border-b-2 border-[#0F1E3D] pb-3 text-center">
              <h1 className="font-display text-2xl font-bold tracking-wide text-[#0F1E3D] uppercase sm:text-[26px]">
                {identity.fullName}
              </h1>
              <p className="mt-0.5 text-sm font-semibold text-slate-700">{selectedTitle}</p>
              <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11.5px] text-slate-700 tabular-nums">
                <span>{contact.phone}</span>
                <span aria-hidden="true">|</span>
                <a href={`mailto:${contact.email}`} className="underline decoration-slate-300 underline-offset-2">
                  {contact.email}
                </a>
                <span aria-hidden="true">|</span>
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-300 underline-offset-2"
                >
                  {contact.linkedinDisplay}
                </a>
                <span aria-hidden="true">|</span>
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-300 underline-offset-2"
                >
                  {contact.githubDisplay}
                </a>
              </p>
            </header>

            {/* 2. Professional Summary / Career Objective */}
            <section className="ats-section mt-4">
              <h2 className="border-b border-slate-300 pb-0.5 font-display text-xs font-bold tracking-wider text-[#0F1E3D] uppercase">
                Professional Summary
              </h2>
              <p className="mt-1.5 text-[12px] leading-relaxed text-slate-800">
                {about.careerObjective}
              </p>
            </section>

            {/* 3. Technical Skills */}
            <section className="ats-section mt-4">
              <h2 className="border-b border-slate-300 pb-0.5 font-display text-xs font-bold tracking-wider text-[#0F1E3D] uppercase">
                Technical Skills
              </h2>
              <div className="mt-1.5 space-y-1 text-[12px] leading-snug text-slate-800">
                {skillCategories.map((category) => (
                  <p key={category.id}>
                    <strong className="font-semibold text-slate-950">{category.title}: </strong>
                    <span>{category.items.map((item) => item.name).join(', ')}</span>
                  </p>
                ))}
              </div>
            </section>

            {/* 4. Internship / Experience */}
            <section className="ats-section mt-4">
              <h2 className="border-b border-slate-300 pb-0.5 font-display text-xs font-bold tracking-wider text-[#0F1E3D] uppercase">
                Internship Experience
              </h2>
              <div className="mt-1.5 space-y-2.5">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]">
                      <p className="font-bold text-slate-950">
                        {exp.role} — {exp.organization}
                      </p>
                      <p className="text-[11.5px] font-medium italic text-slate-700 tabular-nums">
                        {exp.duration}
                      </p>
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[12px] leading-snug text-slate-800">
                      {exp.responsibilities.map((resp) => (
                        <li key={resp}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Projects */}
            <section className="ats-section mt-4">
              <h2 className="border-b border-slate-300 pb-0.5 font-display text-xs font-bold tracking-wider text-[#0F1E3D] uppercase">
                Projects
              </h2>
              <div className="mt-1.5 space-y-2.5">
                {projects.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]">
                      <p className="font-bold text-slate-950">
                        {proj.title}{' '}
                        <span className="font-normal italic text-slate-700">
                          ({proj.technologies.join(', ')})
                        </span>
                      </p>
                      {proj.liveDemoUrl && (
                        <a
                          href={proj.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11.5px] font-medium text-[#1D4ED8] underline underline-offset-2"
                        >
                          Live Demo
                        </a>
                      )}
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[12px] leading-snug text-slate-800">
                      <li>
                        <strong className="font-semibold">Problem:</strong> {proj.problemStatement}
                      </li>
                      <li>
                        <strong className="font-semibold">Solution:</strong> {proj.solution}
                      </li>
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Education */}
            <section className="ats-section mt-4">
              <h2 className="border-b border-slate-300 pb-0.5 font-display text-xs font-bold tracking-wider text-[#0F1E3D] uppercase">
                Education
              </h2>
              <div className="mt-1.5 space-y-1.5 text-[12px]">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 leading-snug"
                  >
                    <p className="text-slate-900">
                      <strong className="font-bold">{edu.degree}</strong>, {edu.institution}
                      {edu.location ? `, ${edu.location}` : ''}
                      {edu.scoreLabel && edu.scoreValue
                        ? ` (${edu.scoreLabel}: ${edu.scoreValue})`
                        : ''}
                    </p>
                    <p className="text-[11.5px] italic text-slate-700 tabular-nums">{edu.duration}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. Certifications */}
            <section className="ats-section mt-4">
              <h2 className="border-b border-slate-300 pb-0.5 font-display text-xs font-bold tracking-wider text-[#0F1E3D] uppercase">
                Certifications
              </h2>
              <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-[12px] leading-snug text-slate-800">
                {certifications.map((cert) => (
                  <li key={cert.id}>
                    <span className="font-semibold text-slate-950">{cert.title}</span> —{' '}
                    {cert.issuer}
                    {includeCertificateIds && cert.certificateNo
                      ? ` (Certificate No: ${cert.certificateNo})`
                      : ''}
                    {cert.issueDate ? `, Issued ${cert.issueDate}` : ''}
                  </li>
                ))}
              </ul>
            </section>

            {/* 8. Additional Information */}
            <section className="ats-section mt-4">
              <h2 className="border-b border-slate-300 pb-0.5 font-display text-xs font-bold tracking-wider text-[#0F1E3D] uppercase">
                Additional Information
              </h2>
              <div className="mt-1.5 space-y-1 text-[12px] leading-snug text-slate-800">
                <p>
                  <strong className="font-semibold text-slate-950">Languages: </strong>
                  {about.languages.map((l) => `${l.language} (${l.proficiency})`).join(', ')}
                </p>
                {includeAdditionalStrengths && (
                  <p>
                    <strong className="font-semibold text-slate-950">Core Strengths: </strong>
                    {about.strengths.join(' · ')}
                  </p>
                )}
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>,
    document.body
  );
};
