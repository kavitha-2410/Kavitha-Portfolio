/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { NAV_ITEMS, Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { BackToTopButton, ScrollProgressBar } from './components/ScrollControls';
import { Skills } from './components/Skills';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });
  const [activeSection, setActiveSection] = useState<string>('home');
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch {
        // Ignore storage restriction errors
      }
      return next;
    });
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    setActiveSection(sectionId);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        id="portfolio-app-shell"
        className="relative min-h-screen overflow-x-clip bg-[#F6F7FC] text-slate-900 transition-colors duration-300 dark:bg-[#070A19] dark:text-slate-100"
      >
        {/* Subtle Ambient Background Gradient Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="animate-float-slow absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-purple-400/20 blur-3xl dark:bg-purple-600/18" />
          <div className="animate-float-reverse absolute top-1/4 -right-28 h-[26rem] w-[26rem] rounded-full bg-cyan-400/18 blur-3xl dark:bg-blue-600/16" />
          <div className="animate-float-slow absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-pink-400/14 blur-3xl dark:bg-pink-600/12" />
        </div>

        <ScrollProgressBar />

        <div className="relative z-10 animate-page-enter">
          <Navbar
            activeSection={activeSection}
            theme={theme}
            onToggleTheme={toggleTheme}
            onNavigate={scrollToSection}
          />

          <main>
            <Hero
              onOpenResume={() => setResumeOpen(true)}
              onNavigateContact={() => scrollToSection('contact')}
            />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Certifications />
            <Education />
            <Contact />
          </main>

          <Footer
            onOpenResume={() => setResumeOpen(true)}
            onNavigate={scrollToSection}
          />
        </div>

        <BackToTopButton />
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
