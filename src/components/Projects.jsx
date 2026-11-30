'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ExternalLink, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedNodeIndex, setSelectedNodeIndex] = useState(0);

  const activeProject = projects[activeIndex];
  const activeNode =
    activeProject.diagramNodes[selectedNodeIndex] || activeProject.diagramNodes[0];

  const handleSelectProject = (idx) => {
    setActiveIndex(idx);
    setSelectedNodeIndex(0);
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">03 / DEPLOYMENTS &amp; ARCHITECTURE</span>
          <h2 className="section-title">Featured Projects &amp; Pipelines</h2>
          <p className="section-subtitle">
            Select a project to inspect its deployment architecture, workflow stages,
            and implementation details.
          </p>
        </motion.div>

        <div className="projects-tabs" role="tablist" aria-label="Featured projects">
          {projects.map((project, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`project-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleSelectProject(idx)}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectTabGlow"
                    className="project-tab-active-bg"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  />
                )}
                <span className="tab-content-wrap">
                  <span className="tab-badge">{project.badge}</span>
                  <span className="tab-title">{project.title}</span>
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard className="project-showcase-panel">
              <div className="project-info-col">
                <div className="project-meta-line">
                  <span className="project-badge-pill">{activeProject.badge}</span>
                  <span className="project-sub">{activeProject.subtitle}</span>
                </div>

                <h3 className="project-heading">{activeProject.title}</h3>
                <p className="project-desc">{activeProject.summary}</p>

                <div className="project-highlights-block">
                  <h4>Key Engineering Contributions</h4>
                  <ul className="project-highlights-list">
                    {activeProject.highlights.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.06 }}
                      >
                        <span className="bullet-icon">
                          <Check size={14} />
                        </span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="project-stack-block">
                  <h4>Technologies &amp; Concepts</h4>
                  <div className="exp-tags">
                    {activeProject.technologies.map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-cta-row">
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary btn-sm"
                  >
                    <GithubIcon size={16} />
                    <span>View GitHub Profile</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div className="project-blueprint-col">
                <div className="blueprint-card">
                  <div className="blueprint-header">
                    <div className="blueprint-title-row">
                      <Layers size={16} />
                      <span>{activeProject.diagramTitle}</span>
                    </div>
                    <span className="blueprint-hint">Click a stage to inspect</span>
                  </div>

                  <div className="blueprint-nodes">
                    {activeProject.diagramNodes.map((node, idx) => (
                      <motion.button
                        key={node.stage}
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`blueprint-node ${selectedNodeIndex === idx ? 'selected' : ''}`}
                        onClick={() => setSelectedNodeIndex(idx)}
                      >
                        <div className="node-top">
                          <span className="node-stage">{node.stage}</span>
                          <span className="node-status">{node.status}</span>
                        </div>
                        <div className="node-label">{node.label}</div>
                      </motion.button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeNode.stage}
                      className="node-inspector"
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="inspector-tag">STAGE DETAIL · {activeNode.stage}</span>
                      <p>{activeNode.desc}</p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="blueprint-code">
                    <div className="code-header">
                      <span>workflow-preview</span>
                      <span className="code-live-badge">YAML / CONFIG</span>
                    </div>
                    <pre>
                      <code>{activeProject.codeSnippet}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
