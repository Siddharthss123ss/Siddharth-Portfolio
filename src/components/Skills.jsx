'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, GitBranch, Layers, Terminal, Server } from 'lucide-react';
import { skills, skillCategories } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';

const categoryIcons = {
  cloud: <Cloud size={16} />,
  cicd: <GitBranch size={16} />,
  containers: <Layers size={16} />,
  scripting: <Terminal size={16} />,
  development: <Server size={16} />,
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">02 / TECHNICAL MATRIX</span>
          <h2 className="section-title">Cloud, Infrastructure &amp; Engineering Stack</h2>
          <p className="section-subtitle">
            Core tools across AWS cloud infrastructure, CI/CD automation, containerization,
            Linux administration, and full-stack application delivery.
          </p>
        </motion.div>

        <div className="skills-filter-bar" role="tablist" aria-label="Skill categories">
          {skillCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillTabPill"
                    className="filter-active-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="filter-btn-inner">
                  {cat.id !== 'all' && categoryIcons[cat.id]}
                  <span>{cat.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="skills-matrix-grid">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.2) }}
              >
                <SpotlightCard className="skill-matrix-card">
                  <div className="skill-card-top">
                    <span className="skill-cat-icon">{categoryIcons[skill.category]}</span>
                    <span className="skill-tag-badge">{skill.tag}</span>
                  </div>
                  <h3 className="skill-name">{skill.name}</h3>
                  <p className="skill-detail">{skill.detail}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
