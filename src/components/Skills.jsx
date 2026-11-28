import React from 'react';
import SkillsSection from './SkillsSection';
import '../styles/about-skills.css';

/**
 * Skills Component (Section 03 — Technical Skills)
 * Standalone dedicated full-page section showcasing the technology stack grid.
 */
export default function Skills() {
  return (
    <section id="skills" className="skills-page-section full-page-section">
      {/* Background Architectural Subtle Grid Accent */}
      <div className="section-grid-bg" aria-hidden="true" />

      <div className="container skills-page-container">
        <SkillsSection />
      </div>
    </section>
  );
}
