import React from 'react';
import { portfolioData } from './data/portfolioData';
import './App.css';

function App() {
  const { personal, projects, publication, internships, certifications, volunteering, education, skills } = portfolioData;

  return (
    <div className="portfolio-container">
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      {/* Navigation */}
      <nav className="navbar glass-card">
        <div className="nav-content">
          <span className="logo premium-gradient">KPCR</span>
          <div className="nav-links">
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#volunteering">Volunteering</a>
            <a href="#contact" className="btn-primary">Connect</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content animate-fade-in">
          <h1 className="premium-gradient">Hi, I'm {personal.name}</h1>
          <p className="role">{personal.role}</p>
          <p className="about-text">{personal.about}</p>
          <div className="hero-cta">
            <a href="#projects" className="btn-primary">View My Work</a>
            <a href="#contact" className="btn-secondary">Get In Touch</a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <h2 className="premium-gradient">Technical Arsenal</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items], index) => (
            <div key={index} className="skill-category glass-card">
              <h3 className="category-title">{category.replace(/([A-Z])/g, ' $1').toUpperCase()}</h3>
              <div className="skill-tags">
                {items.map((skill, i) => <span key={i} className="skill-tag">{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <h2 className="premium-gradient">Featured Projects</h2>
        <div className="grid-cols">
          {projects.map((project, index) => (
            <div key={index} className="glass-card project-card">
              <span className="project-type">{project.type}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((t, i) => <span key={i} className="tech-tag">{t}</span>)}
              </div>
              <span className="status-badge">{project.status}</span>
              {project.liveLink && (
                <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn-certificate project-btn">
                  View Live Project
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Publication Section (Special Highlight) */}
      <section className="publication-highlight">
        <div className="glass-card full-width-card">
          <span className="accent-label">Significant Achievement</span>
          <h2 className="premium-gradient">International Publication</h2>
          <div className="pub-content">
            <h3>{publication.title}</h3>
            <p className="conf-name">{publication.conference}</p>
            <p className="publisher">{publication.publisher}</p>
            <div className="pub-status">{publication.status}</div>
            <div className="pub-links">
              <a href={publication.paperLink} target="_blank" rel="noreferrer" className="btn-certificate">View Paper PDF</a>
              <a href={publication.presentationLink} target="_blank" rel="noreferrer" className="btn-certificate">Presentation Certificate</a>
            </div>
          </div>
        </div>
      </section>

      {/* Internships Section */}
      <section id="experience" className="internships">
        <h2 className="premium-gradient">Professional Experience</h2>
        <div className="grid-cols">
          {internships.map((intern, index) => (
            <div key={index} className="glass-card internship-card">
              <h3>{intern.organization}</h3>
              <p className="intern-role">{intern.role}</p>
              {intern.date && <p className="intern-date">{intern.date}</p>}
              <ul className="intern-details-list">
                {intern.details.map((detail, i) => <li key={i}>{detail}</li>)}
              </ul>
              {intern.grade && <span className="grade">Performance: {intern.grade}</span>}
              <a href={intern.link} target="_blank" rel="noreferrer" className="btn-certificate">
                Verify Credential
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="education">
        <h2 className="premium-gradient">Education Journey</h2>
        <div className="edu-grid">
          {education.map((edu, index) => (
            <div key={index} className="glass-card edu-card">
              <div className="edu-header">
                <h3>{edu.degree}</h3>
                <span className="edu-date">{edu.duration}</span>
              </div>
              <p className="edu-field">{edu.field}</p>
              <p className="edu-inst">{edu.institution}</p>
              <p className="edu-grade">{edu.grade}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="certifications">
        <h2 className="premium-gradient">Certifications & Training</h2>
        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <div key={index} className="cert-item glass-card">
              <p>{cert.name}</p>
              <a href={cert.link} target="_blank" rel="noreferrer" className="btn-certificate">
                View Certificate
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Volunteering Section */}
      <section id="volunteering" className="volunteering">
        <h2 className="premium-gradient">Volunteering & Social Impact</h2>
        <div className="cert-grid">
          {volunteering.map((item, index) => (
            <div key={index} className="cert-item glass-card">
              <p>{item.name}</p>
              <a href={item.link} target="_blank" rel="noreferrer" className="btn-certificate">
                View Certificate
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="glass-card contact-card animate-fade-in">
          <div className="contact-header">
            <span className="accent-label">Ready for the next challenge</span>
            <h2 className="premium-gradient">Let's Build Something Together</h2>
            <p>I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open!</p>
          </div>
          
          <div className="contact-grid">
            <a href={`mailto:${personal.email}`} className="contact-item glass-card">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div className="contact-info">
                <span>Email Me</span>
                <p>{personal.email}</p>
              </div>
            </a>

            <div className="social-grid">
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="social-item glass-card">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                <div className="social-text">
                  <span>Connect via</span>
                  <p>LinkedIn</p>
                </div>
              </a>
              <a href={personal.github} target="_blank" rel="noreferrer" className="social-item glass-card">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                <div className="social-text">
                  <span>Follow on</span>
                  <p>GitHub</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 {personal.name}. Built with Passion & React.</p>
      </footer>
    </div>
  );
}

export default App;
