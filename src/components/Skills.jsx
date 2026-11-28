import React from 'react';
import { Cpu, Code2, Smartphone, Terminal, CheckCircle2 } from 'lucide-react';
import { skillsData } from '../data/skills';
import '../styles/sections.css';

/**
 * Skills Component
 * Displays technical capabilities in clean monochrome cards.
 * Covers HTML, CSS, JavaScript, React, Tailwind CSS, Flutter, Dart, Java, Git, Docker.
 */
export default function Skills() {
  const getCategoryIcon = (index) => {
    switch (index) {
      case 0:
        return <Code2 size={20} />;
      case 1:
        return <Smartphone size={20} />;
      default:
        return <Terminal size={20} />;
    }
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Cpu size={13} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            Core toolset cultivated through coursework, personal projects, and continuous hands-on practice.
          </p>
        </div>

        {/* Skills Categories Grid */}
        <div className="skills-grid">
          {skillsData.categories.map((category, idx) => (
            <div key={category.name} className="skill-category-card">
              <div className="skill-category-header">
                <div className="skill-cat-icon">
                  {getCategoryIcon(idx)}
                </div>
                <h3 className="skill-cat-title">{category.name}</h3>
              </div>

              <p className="skill-cat-desc">{category.description}</p>

              <div className="skills-items-list">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="skill-pill-item">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-meta">{skill.highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
