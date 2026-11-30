'use client';

import React from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profile } from '../data/portfolioData';

const Footer = ({ onOpenResume }) => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-brand">
            siddharth<span>.devops</span>
          </div>
          <p className="footer-note">
            {profile.name} &mdash; {profile.role} ({profile.tagline}) &bull; {profile.location}
          </p>
        </div>

        <div className="footer-right">
          <button type="button" className="footer-link-btn" onClick={onOpenResume}>
            Resume
          </button>
          <a href={`mailto:${profile.email}`} className="footer-icon" aria-label="Email">
            <Mail size={16} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon"
            aria-label="GitHub"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
