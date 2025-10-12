import React, { useEffect, useRef } from 'react';

const About = () => {
  const sectionRef = useRef(null);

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
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">
              About <span className="gradient-text">Me</span>
            </h2>
            
            <div className="about-grid">
              <div className="about-card">
                <div className="card-icon">🎓</div>
                <h3>Education</h3>
                <p>
                  <strong>BCA</strong> - Makhanlal Chaturvedi University<br/>
                  <strong>MCA</strong> - UIT RGPV Bhopal (Pursuing)
                </p>
              </div>
              
              <div className="about-card">
                <div className="card-icon">💻</div>
                <h3>Developer</h3>
                <p>
                  Full Stack Developer with expertise in MERN stack, 
                  building scalable web applications with modern technologies.
                </p>
              </div>
              
              <div className="about-card">
                <div className="card-icon">🏏</div>
                <h3>Cricket Player</h3>
                <p>
                  Represented Madhya Pradesh in Under-15 & Under-19 categories. 
                  Captain of University Cricket Team.
                </p>
              </div>
              
              <div className="about-card">
                <div className="card-icon">🚀</div>
                <h3>Achievements</h3>
                <p>
                  200+ DSA Problems Solved<br/>
                  100+ LeetCode Problems<br/>
                  Multiple Real-world Projects
                </p>
              </div>
            </div>
            
            <div className="about-description">
              <p>
                I'm a passionate Full Stack Developer and problem solver with a strong foundation 
                in computer science fundamentals. When I'm not coding, you'll find me leading 
                cricket teams to victory or solving challenging DSA problems.
              </p>
            </div>
          </div>
          
          <div className="about-visual">
            <div className="floating-orb orb-1"></div>
            <div className="floating-orb orb-2"></div>
            <div className="visual-card">
              <div className="visual-content">
                <h4>Code + Cricket = 🎯</h4>
                <p>Balancing tech passion with sports excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;