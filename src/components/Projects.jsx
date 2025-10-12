import React, { useEffect, useRef, useState } from 'react';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);
  const sectionRef = useRef(null);

  const projects = [
    {
      title: "Space Exploration Web App",
      description: "Interactive web app displaying 100+ space missions with quizzes and videos",
      technologies: ["HTML", "CSS", "JavaScript", "Express.js", "MongoDB", "REST APIs"],
      features: [
        "Custom API with 20+ endpoints",
        "30+ quiz questions integration", 
        "50+ YouTube videos",
        "Responsive design for 5+ devices"
      ],
      github: "#",
      live: "#",
      image: "🚀"
    },
    {
      title: "Shopping Web App",
      description: "Full-stack e-commerce application with admin panel and product management",
      technologies: ["React.js", "Node.js", "Express", "MongoDB"],
      features: [
        "Admin panel with CRUD operations",
        "40% faster product search",
        "1000+ user records management", 
        "Reusable React components"
      ],
      github: "#",
      live: "#",
      image: "🛒"
    }
  ];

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
    <section id="projects" className="projects-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        
        <div className="projects-container">
          <div className="project-navigation">
            {projects.map((project, index) => (
              <button
                key={index}
                className={`nav-btn ${activeProject === index ? 'active' : ''}`}
                onClick={() => setActiveProject(index)}
              >
                {project.title}
              </button>
            ))}
          </div>
          
          <div className="project-display">
            <div className="project-card">
              <div className="project-visual">
                <div className="project-image">
                  <span style={{fontSize: '4rem'}}>{projects[activeProject].image}</span>
                </div>
              </div>
              
              <div className="project-details">
                <h3>{projects[activeProject].title}</h3>
                <p>{projects[activeProject].description}</p>
                
                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {projects[activeProject].features.map((feature, index) => (
                      <li key={index}>✅ {feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="technologies">
                  <h4>Technologies:</h4>
                  <div className="tech-tags">
                    {projects[activeProject].technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                
                <div className="project-links">
                  <a href={projects[activeProject].github} className="project-link">
                    📁 GitHub
                  </a>
                  <a href={projects[activeProject].live} className="project-link primary">
                    🌐 Live Demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;