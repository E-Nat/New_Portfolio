import React from 'react';
import { GraduationCap, MapPin, Calendar, BookOpen, Award, Code2 } from 'lucide-react';
import { personalInfo } from '../data/skills';
import '../styles/sections.css';

/**
 * About Component
 * Introduces education, background, interests, and career goals
 * with liquid glass profile card and stats.
 */
export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <BookOpen size={13} />
            <span>Profile & Background</span>
          </div>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Computer Science & Engineering student bridging thoughtful design and modern web architecture.
          </p>
        </div>

        {/* Content Grid */}
        <div className="about-grid">
          {/* Left Column: Glass Profile Card */}
          <div className="glass-panel about-card-profile">
            <div className="about-avatar-wrapper">
              <img
                src="/assets/profile.png"
                alt="E-Nat profile portrait"
                className="about-avatar-img"
                onError={(e) => {
                  // Fallback if image path not found
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>

            <h3 className="about-profile-name">{personalInfo.fullName}</h3>
            <p className="about-profile-role">{personalInfo.subtitle}</p>

            <div className="about-quick-specs">
              <div className="spec-item">
                <span className="spec-label">Education</span>
                <span className="spec-value">4th Year CSE</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">University</span>
                <span className="spec-value">ACLEDA University of Business</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Location</span>
                <span className="spec-value">Phnom Penh, Cambodia</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Status</span>
                <span className="spec-value">Open for Opportunities</span>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Key Highlights */}
          <div className="about-content-right">
            <p className="about-lead-text">
              {personalInfo.aboutMe.intro}
            </p>

            <p className="about-secondary-text">
              {personalInfo.aboutMe.background}
            </p>

            <p className="about-secondary-text">
              {personalInfo.aboutMe.goals}
            </p>

            {/* Highlights Grid */}
            <div className="about-highlights-grid">
              <div className="highlight-box">
                <div className="highlight-number">4th Year</div>
                <div className="highlight-label">Senior Undergraduate Student</div>
              </div>

              <div className="highlight-box">
                <div className="highlight-number">Web Dev</div>
                <div className="highlight-label">Core Technical Passion</div>
              </div>

              <div className="highlight-box">
                <div className="highlight-number">6+</div>
                <div className="highlight-label">Completed Full Projects</div>
              </div>

              <div className="highlight-box">
                <div className="highlight-number">Clean Code</div>
                <div className="highlight-label">Component & Architecture Focus</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
