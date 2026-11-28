import React from 'react';
import SkillsSection from './SkillsSection';
import { aboutMeContent } from '../data/skills';
import '../styles/about-skills.css';

/**
 * AboutSection Component
 * Second section of the homepage directly following the Hero.
 * Contains:
 *   - Part A: About Me ("About Me ↘") with clean narrative paragraphs.
 *   - Part B: My Technical Skills ("My Skills ↘") with circular monochrome glass icons.
 */
export default function AboutSection() {
  return (
    <section id="about" className="about-skills-section">
      {/* Subtle Monochrome Grid Layer */}
      <div className="section-grid-bg" aria-hidden="true" />

      <div className="container about-skills-container">
        {/* Part A — About Me */}
        <div className="about-me-block">
          <h2 className="section-main-heading">
            <span>{aboutMeContent.heading}</span>
          </h2>

          <div className="about-paragraphs">
            {aboutMeContent.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={`about-paragraph ${idx === 0 ? 'lead' : ''}`}
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Part B — My Technical Skills */}
        <SkillsSection />
      </div>
    </section>
  );
}
