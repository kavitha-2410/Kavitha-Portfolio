import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, FileText, Github, Linkedin, Mail, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
  onNavigateContact: () => void;
}

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  decimals = 0,
  suffix = '',
}) => {
  const [value, setValue] = useState<number>(target);
  const hasAnimatedRef = useRef(false);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || hasAnimatedRef.current) {
      setValue(target);
      return;
    }

    const node = elRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const duration = 900;
        const start = performance.now();
        setValue(0);

        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(target * eased);
          if (progress < 1) {
            window.requestAnimationFrame(tick);
          } else {
            setValue(target);
          }
        };

        window.requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={elRef} className="tabular-nums">
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onNavigateContact }) => {
  const { identity, contact, education, experience, projects, certifications } = portfolioData;
  const roles = identity.roles;

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayedRole(roles[0]);
      return;
    }

    const currentFullRole = roles[roleIndex];
    let timeoutId: number;

    if (!isDeleting && displayedRole === currentFullRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayedRole === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextText = isDeleting
        ? currentFullRole.slice(0, Math.max(0, displayedRole.length - 1))
        : currentFullRole.slice(0, displayedRole.length + 1);
      timeoutId = window.setTimeout(
        () => setDisplayedRole(nextText),
        isDeleting ? 32 : 56
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedRole, isDeleting, roleIndex, roles]);

  const primaryDegree = education[0];
  const primaryInternship = experience[0];
  const parsedCgpa = parseFloat(primaryDegree.scoreValue || '7.68');

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-indigo-200/70 bg-gradient-to-b from-indigo-50/70 via-[#F6F7FC] to-white py-14 sm:py-20 lg:py-24 dark:border-indigo-500/20 dark:from-[#0B102B] dark:via-[#080C20] dark:to-[#070A19]"
    >
      {/* Subtle Hero Radial Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 h-96 w-96 rounded-full bg-gradient-to-tr from-violet-500/15 via-blue-500/15 to-pink-500/15 blur-3xl dark:from-violet-600/25 dark:via-cyan-500/15 dark:to-pink-600/20"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Identity & Primary Actions */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-semibold tracking-wide text-violet-700 dark:text-cyan-300">
                {identity.availabilityStatus}
              </p>

              {/* Single Name Appearance in Hero Section */}
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-white">
                <span className="text-slate-700 dark:text-slate-200">Hi, I am </span>
                <span className="accent-gradient-text">{identity.fullName}</span>
              </h1>

              <div className="mt-4 flex min-h-[2.25rem] items-center gap-2 text-lg font-medium text-slate-700 sm:text-xl dark:text-indigo-100">
                <span aria-live="polite">{displayedRole}</span>
                <span
                  aria-hidden="true"
                  className="accent-gradient-bar inline-block h-5 w-0.5 rounded-full"
                />
              </div>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-300">
                {identity.heroSummary}
              </p>
            </div>

            <div className="mt-8 space-y-6">
              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="accent-gradient-bg group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_-8px_rgba(99,102,241,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-6px_rgba(124,58,237,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 dark:focus-visible:ring-offset-[#070A19]"
                >
                  <FileText className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>

                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="glass-surface inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-indigo-200 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 dark:border-indigo-400/25 dark:text-white dark:hover:border-cyan-400/60 dark:hover:text-cyan-300 dark:focus-visible:ring-offset-[#070A19]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </button>
              </div>

              {/* Social Profiles */}
              <div className="flex flex-wrap items-center gap-4 pt-1 text-sm font-medium">
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface group inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-indigo-200/80 px-3.5 py-1.5 text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-indigo-400/20 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                >
                  <Github className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>

                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface group inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-indigo-200/80 px-3.5 py-1.5 text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-indigo-400/20 dark:text-slate-200 dark:hover:border-pink-400/50 dark:hover:text-pink-300"
                >
                  <Linkedin className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Creative Gradient-Framed Studio Portrait */}
          <div className="lg:col-span-5">
            <div className="relative h-full rounded-2xl bg-gradient-to-br from-violet-500 via-blue-500 to-pink-500 p-[2px] shadow-[0_20px_50px_-15px_rgba(124,58,237,0.4)]">
              <div className="relative h-full min-h-[340px] overflow-hidden rounded-[14px] bg-slate-100 dark:bg-[#0D132E]">
                {!portraitError ? (
                  <img
                    src={identity.portraitUrl}
                    alt={identity.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full max-h-[460px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02] lg:max-h-none"
                  />
                ) : (
                  <div className="accent-gradient-bg flex h-full min-h-[340px] flex-col items-center justify-center p-8 text-center text-white">
                    <User className="h-12 w-12 opacity-90" aria-hidden="true" />
                    <span className="mt-3 text-sm font-medium text-indigo-100">{identity.primaryTitle}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Verified Achievement Strip with Animated Counters */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-surface rounded-2xl border border-indigo-200/70 px-5 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/60 dark:border-indigo-400/20 dark:hover:border-violet-400/40">
            <p className="text-xs font-medium text-slate-500 dark:text-indigo-200/70">Academic CGPA</p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
              <span className="accent-gradient-text">
                <AnimatedCounter target={parsedCgpa} decimals={2} />
              </span>{' '}
              <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                / 10 · B.E. CSE
              </span>
            </p>
            <p className="mt-0.5 text-xs text-slate-600 tabular-nums dark:text-slate-400">
              {primaryDegree.duration}
            </p>
          </div>

          <div className="glass-surface rounded-2xl border border-indigo-200/70 px-5 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/60 dark:border-indigo-400/20 dark:hover:border-blue-400/40">
            <p className="text-xs font-medium text-slate-500 dark:text-indigo-200/70">Industry Internship</p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
              <span className="accent-gradient-text">
                <AnimatedCounter target={experience.length} />
              </span>{' '}
              <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                · {primaryInternship.organization}
              </span>
            </p>
            <p className="mt-0.5 text-xs text-slate-600 tabular-nums dark:text-slate-400">
              {primaryInternship.role} · {primaryInternship.duration}
            </p>
          </div>

          <div className="glass-surface rounded-2xl border border-indigo-200/70 px-5 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 dark:border-indigo-400/20 dark:hover:border-cyan-400/40">
            <p className="text-xs font-medium text-slate-500 dark:text-indigo-200/70">Portfolio Builds</p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
              <span className="accent-gradient-text">
                <AnimatedCounter target={projects.length} />
              </span>{' '}
              <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                Web Projects
              </span>
            </p>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              HTML5 · CSS3 · JavaScript · GitHub Pages
            </p>
          </div>

          <div className="glass-surface rounded-2xl border border-indigo-200/70 px-5 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-pink-400/60 dark:border-indigo-400/20 dark:hover:border-pink-400/40">
            <p className="text-xs font-medium text-slate-500 dark:text-indigo-200/70">Verified Credentials</p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
              <span className="accent-gradient-text">
                <AnimatedCounter target={certifications.length} />
              </span>{' '}
              <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                Certifications
              </span>
            </p>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Anthropic · LetsUpgrade (SQL, HTML/CSS)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
