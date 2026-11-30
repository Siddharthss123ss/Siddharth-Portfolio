'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, MapPin, ArrowDownRight } from 'lucide-react';
import { profile, heroMetrics } from '../data/portfolioData';
import CloudGlobe3D from './CloudGlobe3D';
import { GithubIcon, LinkedinIcon } from './Icons';
import { ScrambleText, SpotlightCard, MagneticWrap } from './MotionPrimitives';

const marqueeStack = [
  'AWS EC2 / S3 / IAM / VPC',
  'GitHub Actions CI/CD',
  'Docker & Compose',
  'Kubernetes',
  'Terraform Fundamentals',
  'Linux (Ubuntu)',
  'Bash Scripting',
  'Node.js & React.js',
  'MySQL',
  '300+ DSA Solved',
];

const Hero = ({ onOpenResume, globeBurst }) => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-ambient-orb orb-emerald" aria-hidden="true" />
      <div className="hero-ambient-orb orb-cyan" aria-hidden="true" />

      <div className="container hero-grid">
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="availability-pill"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <span className="status-dot" />
            <span>{profile.availability}</span>
            <span className="pill-divider">•</span>
            <span className="pill-location">
              <MapPin size={13} />
              {profile.location}
            </span>
          </motion.div>

          <h1 className="hero-title">
            <span className="hero-greeting">Hi, I&apos;m </span>
            <ScrambleText text={profile.name} className="hero-name" />
          </h1>

          <div className="hero-role-row">
            <span className="role-primary">{profile.role}</span>
            <span className="role-sep">|</span>
            <span className="role-secondary">{profile.tagline}</span>
          </div>

          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-actions">
            <MagneticWrap>
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollToSection('projects')}
              >
                <span>Explore Cloud &amp; CI/CD Projects</span>
                <ArrowDownRight size={17} />
              </button>
            </MagneticWrap>

            <MagneticWrap>
              <button
                type="button"
                className="btn-secondary"
                onClick={onOpenResume}
              >
                <FileText size={16} />
                <span>Interactive Resume</span>
              </button>
            </MagneticWrap>

            <div className="hero-socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
            </div>
          </div>

          <div className="hero-metrics">
            {heroMetrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.25 + idx * 0.08 }}
              >
                <SpotlightCard className="metric-card">
                  <div className="metric-value">{metric.value}</div>
                  <div className="metric-label">{metric.label}</div>
                  <div className="metric-sublabel">{metric.sublabel}</div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="hero-right">
          <CloudGlobe3D burstTrigger={globeBurst} />
        </div>
      </div>

      {/* Infinite DevOps Tech Ticker */}
      <div className="tech-marquee-wrap" aria-label="Technology ticker">
        <div className="tech-marquee-track">
          {[...marqueeStack, ...marqueeStack].map((item, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
