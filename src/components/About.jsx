'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { education, additionalHighlights } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';

const About = () => {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">04 / CREDENTIALS &amp; LEADERSHIP</span>
          <h2 className="section-title">Education, Problem Solving &amp; Team Leadership</h2>
          <p className="section-subtitle">
            Strong academic grounding in computer applications paired with algorithmic discipline
            and university-level team captaincy.
          </p>
        </motion.div>

        <div className="credentials-grid">
          <div className="credentials-column">
            <h3 className="column-heading">Academic Background</h3>
            <div className="edu-list">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                >
                  <SpotlightCard className="edu-card">
                    <div className="edu-top">
                      <span className="edu-year-pill">{edu.year}</span>
                    </div>
                    <h4 className="edu-degree">{edu.degree}</h4>
                    <p className="edu-institution">{edu.institution}</p>
                    <p className="edu-detail">{edu.detail}</p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="credentials-column">
            <h3 className="column-heading">Additional Highlights</h3>
            <div className="edu-list">
              {additionalHighlights.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.12 + idx * 0.1 }}
                >
                  <SpotlightCard className="highlight-card">
                    <div className="highlight-top">
                      <span className="highlight-icon">
                        <Award size={18} />
                      </span>
                      <span className="highlight-platform">{item.platform}</span>
                    </div>
                    <h4 className="edu-degree">{item.title}</h4>
                    <p className="edu-detail">{item.description}</p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
