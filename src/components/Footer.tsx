import React from 'react';
import { portfolioData } from '../data/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume, onNavigate }) => {
  const { contact } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="glass-surface border-t border-indigo-200/70 py-8 dark:border-indigo-500/20">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:px-6 lg:px-8 dark:text-slate-300">
        <p className="tabular-nums">
          © {year} · Frontend &amp; Full Stack Developer Portfolio
        </p>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="transition-colors hover:text-violet-700 dark:hover:text-cyan-300"
          >
            Top
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="transition-colors hover:text-violet-700 dark:hover:text-cyan-300"
          >
            ATS Resume
          </button>
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-violet-700 dark:hover:text-cyan-300"
          >
            GitHub
          </a>
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-violet-700 dark:hover:text-cyan-300"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};
