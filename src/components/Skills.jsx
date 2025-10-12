import React, { useEffect, useRef, useState } from 'react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');
  const sectionRef = useRef(null);

  const skillsData = {
    frontend: [
      { name: 'HTML/CSS', level: 90, icon: '🛠️' },
      { name: 'JavaScript', level: 85, icon: '⚡' },
      { name: 'React.js', level: 80, icon: '⚛️' },
      { name: 'Bootstrap', level: 75, icon: '🎨' }
    ],
    backend: [
      { name: 'Node.js', level: 80, icon: '🟢' },
      { name: 'Express.js', level: 75, icon: '🚀' },
      { name: 'MongoDB', level: 70, icon: '🍃' },
      { name: 'Python', level: 65, icon: '🐍' }
    ],
    programming: [
      { name: 'C/C++', level: 85, icon: '🔷' },
      { name: 'DSA', level: 80, icon: '🧠' },
      { name: 'Git/GitHub', level: 75, icon: '📚' },
      { name: 'REST APIs', level: 70, icon: '🌐' }
    ]
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        
        <div className="skills-categories">
          <button 
            className={`category-btn ${activeCategory === 'frontend' ? 'active' : ''}`}
            onClick={() => setActiveCategory('frontend')}
          >
            🎨 Frontend
          </button>
          <button 
            className={`category-btn ${activeCategory === 'backend' ? 'active' : ''}`}
            onClick={() => setActiveCategory('backend')}
          >
            ⚙️ Backend
          </button>
          <button 
            className={`category-btn ${activeCategory === 'programming' ? 'active' : ''}`}
            onClick={() => setActiveCategory('programming')}
          >
            💻 Programming
          </button>
        </div>
        
        <div className="skills-grid">
          {skillsData[activeCategory].map((skill, index) => (
            <div key={skill.name} className="skill-card" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="skill-header">
                <span className="skill-icon">{skill.icon}</span>
                <h4>{skill.name}</h4>
              </div>
              <div className="skill-bar">
                <div 
                  className="skill-progress" 
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
              <span className="skill-percentage">{skill.level}%</span>
            </div>
          ))}
        </div>
        
        <div className="skills-stats">
          <div className="stat-card">
            <h3>200+</h3>
            <p>DSA Problems Solved</p>
          </div>
          <div className="stat-card">
            <h3>100+</h3>
            <p>LeetCode Solutions</p>
          </div>
          <div className="stat-card">
            <h3>5+</h3>
            <p>Projects Completed</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;