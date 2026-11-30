'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import LiveOpsDeck from './LiveOpsDeck';
import Experience from './Experience';
import Skills from './Skills';
import Projects from './Projects';
import About from './About';
import Contact from './Contact';
import Footer from './Footer';
import ResumeModal from './ResumeModal';
import CommandPalette from './CommandPalette';
import {
  TopologyCanvas,
  BootLoader,
  ScrollPipeline,
} from './MotionPrimitives';

const SECTIONS = [
  { id: 'hero', label: '3D Globe' },
  { id: 'live-ops', label: 'Live Ops' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function PortfolioApp() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [globeBurst, setGlobeBurst] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      let current = 'hero';
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = sec.id;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCloseCmd = useCallback((mode) => {
    if (mode === 'toggle') {
      setCmdOpen((prev) => !prev);
    } else {
      setCmdOpen(false);
    }
  }, []);

  return (
    <div className="App">
      <BootLoader />
      <TopologyCanvas />
      <div className="infra-grid-bg" aria-hidden="true" />
      <ScrollPipeline activeSection={activeSection} sections={SECTIONS} />

      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommand={() => setCmdOpen(true)}
      />

      <main>
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          globeBurst={globeBurst}
        />
        <LiveOpsDeck onPulseGlobe={() => setGlobeBurst((n) => n + 1)} />
        <Experience />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>

      <Footer onOpenResume={() => setResumeOpen(true)} />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CommandPalette
        isOpen={cmdOpen}
        onClose={handleCloseCmd}
        onOpenResume={() => setResumeOpen(true)}
      />
    </div>
  );
}
