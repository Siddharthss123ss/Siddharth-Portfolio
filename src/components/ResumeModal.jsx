'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer } from 'lucide-react';
import {
  profile,
  experience,
  projects,
  education,
  additionalHighlights,
} from '../data/portfolioData';

const ResumeModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="resume-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Siddharth Singh Resume Preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="resume-modal-container"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          >
            <div className="resume-modal-toolbar no-print">
              <span className="resume-toolbar-title">
                ATS Resume Preview · Siddharth Singh
              </span>
              <div className="resume-toolbar-actions">
                <button
                  type="button"
                  className="btn-primary btn-sm"
                  onClick={() => window.print()}
                >
                  <Printer size={15} />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={onClose}
                  aria-label="Close resume preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="resume-sheet" id="printable-resume">
              <div className="rs-header">
                <h1>{profile.name.toUpperCase()}</h1>
                <p className="rs-subtitle">
                  {profile.role.toUpperCase()} &nbsp;|&nbsp; {profile.tagline.toUpperCase()}
                </p>
                <p className="rs-contact-line">
                  {profile.location} &bull; {profile.phone} &bull; {profile.email}
                </p>
                <p className="rs-contact-line">
                  GitHub: {profile.githubHandle} &bull; LinkedIn: {profile.linkedinHandle}
                </p>
              </div>

              <section className="rs-section">
                <h2>PROFESSIONAL SUMMARY</h2>
                <p>{profile.summary}</p>
              </section>

              <section className="rs-section">
                <h2>TECHNICAL SKILLS</h2>
                <ul className="rs-skills-list">
                  <li><strong>Cloud:</strong> AWS (EC2, S3, IAM, VPC)</li>
                  <li><strong>CI/CD &amp; Version Control:</strong> GitHub Actions, Git, GitHub; Jenkins (familiarity)</li>
                  <li><strong>Containers &amp; Orchestration:</strong> Docker, Docker Compose, Kubernetes</li>
                  <li><strong>Operating Systems &amp; Scripting:</strong> Linux (Ubuntu), Bash; Python basics</li>
                  <li><strong>Infrastructure &amp; Development:</strong> Terraform (fundamentals), JavaScript, Node.js, React.js</li>
                  <li><strong>Database:</strong> MySQL</li>
                </ul>
              </section>

              <section className="rs-section">
                <h2>EXPERIENCE</h2>
                {experience.map((exp) => (
                  <div key={exp.company} className="rs-item">
                    <div className="rs-item-head">
                      <strong>{exp.role} | {exp.company}</strong>
                      <span>{exp.period}</span>
                    </div>
                    <ul>
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              <section className="rs-section">
                <h2>PROJECTS</h2>
                {projects.map((proj) => (
                  <div key={proj.id} className="rs-item">
                    <div className="rs-item-head">
                      <strong>{proj.title} | {proj.subtitle}</strong>
                    </div>
                    <ul>
                      {proj.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              <section className="rs-section">
                <h2>EDUCATION</h2>
                {education.map((edu) => (
                  <div key={edu.degree} className="rs-item-head">
                    <span><strong>{edu.degree}</strong> | {edu.institution}</span>
                    <span>{edu.year}</span>
                  </div>
                ))}
              </section>

              <section className="rs-section">
                <h2>ADDITIONAL</h2>
                <ul>
                  {additionalHighlights.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}</strong> ({item.platform})
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
