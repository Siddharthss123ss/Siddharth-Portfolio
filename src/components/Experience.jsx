'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Check } from 'lucide-react';
import { experience } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">01 / WORK EXPERIENCE</span>
          <h2 className="section-title">Hands-On DevOps &amp; Release Engineering</h2>
          <p className="section-subtitle">
            Real-world exposure to AWS deployment workflows, GitHub Actions CI/CD automation,
            and collaborative backend delivery.
          </p>
        </motion.div>

        <div className="experience-list">
          {experience.map((item) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard className="experience-card">
                <div className="exp-header">
                  <div className="exp-title-group">
                    <div className="exp-badge-row">
                      <span className="exp-duration-pill">{item.duration}</span>
                      <span className="exp-type-pill">{item.type}</span>
                    </div>
                    <h3 className="exp-role">{item.role}</h3>
                    <div className="exp-company">
                      <GitBranch size={16} />
                      <span>{item.company}</span>
                    </div>
                  </div>
                  <div className="exp-period">{item.period}</div>
                </div>

                <div className="exp-workflow-strip" aria-label="Deployment workflow stages">
                  {item.workflowSteps.map((ws, idx) => (
                    <React.Fragment key={ws.step}>
                      <motion.div
                        className="workflow-node"
                        initial={{ opacity: 0, scale: 0.94 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: idx * 0.1 }}
                        whileHover={{ y: -4, borderColor: 'rgba(52, 211, 153, 0.5)' }}
                      >
                        <span className="workflow-step">{ws.step}</span>
                        <div className="workflow-title">{ws.title}</div>
                        <div className="workflow-detail">{ws.detail}</div>
                      </motion.div>
                      {idx < item.workflowSteps.length - 1 && (
                        <div className="workflow-connector-animated" aria-hidden="true">
                          <span className="connector-line" />
                          <span className="connector-pulse" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <ul className="exp-highlights">
                  {item.highlights.map((bullet, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: 0.1 + i * 0.06 }}
                    >
                      <span className="bullet-icon">
                        <Check size={14} />
                      </span>
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {item.stack.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
