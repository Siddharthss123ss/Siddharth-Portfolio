'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  FileText,
  Mail,
  Copy,
  Check,
  Layers,
  Briefcase,
  Cpu,
  GraduationCap,
  Search,
  X,
} from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function CommandPalette({ isOpen, onClose, onOpenResume }) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose('toggle');
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const jumpTo = (id) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const actions = [
    {
      id: 'exp',
      label: 'Jump to Experience — Hambire Solutions',
      hint: 'Section 01',
      icon: <Briefcase size={16} />,
      run: () => jumpTo('experience'),
    },
    {
      id: 'skills',
      label: 'Jump to Cloud & DevOps Stack',
      hint: 'Section 02',
      icon: <Cpu size={16} />,
      run: () => jumpTo('skills'),
    },
    {
      id: 'projects',
      label: 'Inspect AWS CI/CD & 3-Tier Projects',
      hint: 'Section 03',
      icon: <Layers size={16} />,
      run: () => jumpTo('projects'),
    },
    {
      id: 'edu',
      label: 'View MCA / BCA Education & Leadership',
      hint: 'Section 04',
      icon: <GraduationCap size={16} />,
      run: () => jumpTo('about'),
    },
    {
      id: 'contact',
      label: 'Jump to Contact & Socials',
      hint: 'Section 05',
      icon: <Mail size={16} />,
      run: () => jumpTo('contact'),
    },
    {
      id: 'resume',
      label: 'Open Interactive ATS Resume (PDF Print)',
      hint: 'Modal',
      icon: <FileText size={16} />,
      run: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: 'copy',
      label: copied ? `Copied ${profile.email}` : `Copy Email (${profile.email})`,
      hint: 'Clipboard',
      icon: copied ? <Check size={16} /> : <Copy size={16} />,
      run: copyEmail,
    },
    {
      id: 'hero',
      label: 'Open Interactive DevOps Terminal',
      hint: 'Top',
      icon: <Terminal size={16} />,
      run: () => jumpTo('hero'),
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cmdk-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="cmdk-panel"
            initial={{ opacity: 0, scale: 0.94, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            role="dialog"
            aria-label="Quick Command Palette"
          >
            <div className="cmdk-search-row">
              <Search size={17} className="cmdk-search-icon" />
              <input
                type="text"
                autoFocus
                className="cmdk-input"
                placeholder="Type a command or jump to section..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                className="cmdk-close"
                onClick={() => onClose()}
                aria-label="Close command palette"
              >
                <X size={16} />
              </button>
            </div>

            <div className="cmdk-list">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="cmdk-item"
                  onClick={item.run}
                >
                  <span className="cmdk-item-left">
                    <span className="cmdk-item-icon">{item.icon}</span>
                    <span>{item.label}</span>
                  </span>
                  <span className="cmdk-hint">{item.hint}</span>
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="cmdk-empty">No matching actions found.</div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
