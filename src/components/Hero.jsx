import React from 'react';
import { ArrowRight, Mail, Sparkles, GraduationCap, Briefcase } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import FolderVisual from './FolderVisual';
import { personalInfo } from '../data/skills';
import '../styles/hero.css';

/**
 * Hero Component
 * Two-column desktop layout.
 * Left: Introduction, badges, interest, primary button ("View My Work →"), social links.
 * Right: Liquid Glass portfolio folder card.
 * Strict rules: No Download CV button, no logo in navbar, name only in hero introduction.
 */
export default function Hero() {
  const scrollToProjects = (e) => {
    e.preventDefault();
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Personal Introduction */}
          <div className="hero-content">
            {/* Small Glass Badge */}
            <div className="hero-badge-wrapper">
              <div className="hero-badge">
                <Sparkles size={14} />
                <span>{personalInfo.roleBadge}</span>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="hero-title">
              {personalInfo.headline}
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle">
              {personalInfo.subtitle}
            </p>

            {/* Status Badges */}
            <div className="hero-status-group">
              <div className="hero-status-pill">
                <GraduationCap size={15} />
                <span>{personalInfo.statusBadges[0]}</span>
              </div>
              <div className="hero-status-pill">
                <Briefcase size={15} />
                <span className="status-dot" style={{ margin: '0 2px' }} />
                <span>{personalInfo.statusBadges[1]}</span>
              </div>
            </div>

            {/* Interest Statement */}
            <div className="hero-interest">
              <span>Main Focus:</span>
              <span className="hero-interest-accent">{personalInfo.interest}</span>
            </div>

            {/* Action CTA & Socials */}
            <div className="hero-actions">
              {/* Primary button: "View My Work →" */}
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="btn btn-primary hero-btn"
              >
                <span>View My Work</span>
                <ArrowRight size={17} />
              </a>

              {/* Social Links */}
              <div className="hero-socials" aria-label="Social Profiles">
                <a
                  href={personalInfo.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label="GitHub Profile"
                  title="GitHub"
                >
                  <Github size={18} />
                </a>

                <a
                  href={personalInfo.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>

                <a
                  href={`mailto:${personalInfo.socialLinks.email}`}
                  className="social-icon-btn"
                  aria-label="Email Me"
                  title="Send Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Liquid Glass Portfolio Folder */}
          <div className="hero-visual">
            <FolderVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
