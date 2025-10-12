import React, { useEffect } from 'react';
import './App.css';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ParticleBackground from './components/ParticleBackground';

// Cursor Component - Directly in App.js
const Cursor = () => {
  useEffect(() => {
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (!cursor || !cursorFollower) return;
    
    const handleMouseMove = (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      
      setTimeout(() => {
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
      }, 100);
    };
    
    const handleMouseDown = () => {
      cursor.style.transform = 'scale(0.5)';
      cursorFollower.style.transform = 'scale(1.5)';
    };
    
    const handleMouseUp = () => {
      cursor.style.transform = 'scale(1)';
      cursorFollower.style.transform = 'scale(1)';
    };
    
    // Hover effects for interactive elements
    const handleMouseEnter = () => {
      cursor.style.transform = 'scale(1.5)';
      cursor.style.background = 'var(--neon)';
      cursorFollower.style.transform = 'scale(2)';
      cursorFollower.style.borderColor = 'var(--neon)';
    };
    
    const handleMouseLeave = () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.background = 'transparent';
      cursorFollower.style.transform = 'scale(1)';
      cursorFollower.style.borderColor = 'var(--primary)';
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .card, .project-card, .skill-card, .about-card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div className="cursor"></div>
      <div className="cursor-follower"></div>
    </>
  );
};

function App() {
  return (
    <div className="App">
      <Cursor />
      <ParticleBackground />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;