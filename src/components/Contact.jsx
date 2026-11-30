'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profile } from '../data/portfolioData';
import { SpotlightCard, MagneticWrap } from './MotionPrimitives';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copiedField, setCopiedField] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2200);
    } catch {
      setCopiedField('');
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Hi Siddharth,\n\n${formData.message}\n\nBest regards,\n${formData.name}\n(${formData.email})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatusMessage(
      `Opened your email client addressed to ${profile.email}. You can also copy the email address directly.`
    );
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">05 / GET IN TOUCH</span>
          <h2 className="section-title">Let&apos;s Build Reliable Systems Together</h2>
          <p className="section-subtitle">
            Open to Junior DevOps Engineer, Cloud Engineer, and Build &amp; Release opportunities.
            Reach out directly via email, phone, or LinkedIn.
          </p>
        </motion.div>

        <div className="contact-layout">
          <motion.div
            className="contact-channels"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SpotlightCard className="contact-card">
              <div className="contact-card-left">
                <span className="contact-icon-box">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="contact-label">Email</span>
                  <a href={`mailto:${profile.email}`} className="contact-value-link">
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy('email', profile.email)}
                aria-label="Copy email address"
              >
                {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
              </button>
            </SpotlightCard>

            <SpotlightCard className="contact-card">
              <div className="contact-card-left">
                <span className="contact-icon-box">
                  <Phone size={18} />
                </span>
                <div>
                  <span className="contact-label">Phone</span>
                  <a href={profile.phoneHref} className="contact-value-link">
                    {profile.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy('phone', profile.phone)}
                aria-label="Copy phone number"
              >
                {copiedField === 'phone' ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
              </button>
            </SpotlightCard>

            <SpotlightCard className="contact-card">
              <div className="contact-card-left">
                <span className="contact-icon-box">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="contact-label">Location</span>
                  <span className="contact-value">{profile.location}</span>
                </div>
              </div>
              <span className="remote-pill">Remote / Relocation Ready</span>
            </SpotlightCard>

            <div className="social-card-row">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-profile-card"
              >
                <GithubIcon size={18} />
                <div className="social-text">
                  <strong>GitHub</strong>
                  <span>Siddharthss123ss</span>
                </div>
                <ExternalLink size={14} />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-profile-card"
              >
                <LinkedinIcon size={18} />
                <div className="social-text">
                  <strong>LinkedIn</strong>
                  <span>siddharth-singh</span>
                </div>
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SpotlightCard className="contact-form-card">
              <form onSubmit={handleSubmit}>
                <h3>Send a Quick Message</h3>
                <p className="form-helper">
                  Composes an email directly to {profile.email} with your message details.
                </p>

                <div className="form-row-two">
                  <div className="form-field">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Hiring Manager / Recruiter"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Your Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="Junior DevOps Engineer Opportunity"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    placeholder="Share role details, interview availability, or project questions..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <MagneticWrap className="submit-wrap-full">
                  <button type="submit" className="btn-primary submit-full">
                    <Mail size={16} />
                    <span>Compose Email</span>
                  </button>
                </MagneticWrap>

                {statusMessage && (
                  <motion.div
                    className="form-status-banner"
                    role="status"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {statusMessage}
                  </motion.div>
                )}
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
