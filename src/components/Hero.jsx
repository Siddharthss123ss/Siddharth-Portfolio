import React, { useEffect, useRef } from 'react';

const Hero = () => {
  const textRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    const textElement = textRef.current;
    const subtitleElement = subtitleRef.current;

    // Typewriter effect
    const texts = ['Full Stack Developer', 'Problem Solver', 'Cricket Player'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typeEffect = () => {
      const currentText = texts[textIndex];
      
      if (isDeleting) {
        subtitleElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
      } else {
        subtitleElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
      }

      if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(typeEffect, 500);
      } else {
        setTimeout(typeEffect, isDeleting ? 100 : 150);
      }
    };

    typeEffect();

    // Floating animation for main text
    textElement.style.animation = 'float 3s ease-in-out infinite';
  }, []);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>🚀 Available for Opportunities</span>
          </div>
          
          <h1 className="hero-title" ref={textRef}>
            Siddharth <span className="gradient-text">Singh</span>
          </h1>
          
          <h2 className="hero-subtitle" ref={subtitleRef}></h2>
          
          <p className="hero-description">
            Full Stack Developer | 200+ DSA Problems Solved | Cricket Player
          </p>
          
          <div className="hero-stats">
            <div className="stat">
              <h3>200+</h3>
              <p>DSA Problems</p>
            </div>
            <div className="stat">
              <h3>5+</h3>
              <p>Projects</p>
            </div>
            <div className="stat">
              <h3>2</h3>
              <p>Tech Stacks</p>
            </div>
          </div>
          
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => document.getElementById('projects').scrollIntoView()}>
              View My Work
            </button>
            <button className="btn-secondary" onClick={() => document.getElementById('contact').scrollIntoView()}>
              Get In Touch
            </button>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="floating-card">
            <div className="card-content">
              <div className="code-icon">💻</div>
              <h4>Code & Create</h4>
              <p>Building digital solutions</p>
            </div>
          </div>
          <div className="floating-card delayed">
            <div className="card-content">
              <div className="cricket-icon">🏏</div>
              <h4>Cricket Player</h4>
              <p>MP State Level</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;