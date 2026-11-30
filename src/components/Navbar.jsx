'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, FileText, Command, Menu, X } from 'lucide-react';

const navLinks = [
  { id: 'live-ops', label: 'Live Ops' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ activeSection, onOpenResume, onOpenCommand }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navbar-inner container">
        <a
          href="#hero"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('hero');
          }}
        >
          <span className="brand-icon">
            <Terminal size={16} />
          </span>
          <span className="brand-text">
            siddharth<span className="brand-accent">.devops</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                className={`nav-link ${isActive ? 'active' : ''}`}
                onClick={() => scrollTo(link.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    className="nav-active-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="nav-link-text">{link.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn-cmdk"
            onClick={onOpenCommand}
            title="Command Palette (Ctrl+K)"
            aria-label="Open quick command palette"
          >
            <Command size={13} />
            <span>Ctrl+K</span>
          </button>

          <button
            type="button"
            className="btn-nav-resume"
            onClick={onOpenResume}
          >
            <FileText size={15} />
            <span>Resume</span>
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
                onClick={() => scrollTo(link.id)}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              className="btn-nav-resume mobile-resume-btn"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
            >
              <FileText size={15} />
              <span>View Printable Resume</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
