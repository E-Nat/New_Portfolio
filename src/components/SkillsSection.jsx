import React from 'react';
import SkillCard from './SkillCard';
import { skillsCategories, skillsHeader } from '../data/skills';

/**
 * SkillsSection Component (Part B)
 * Displays "My Skills ↘" with circular monochrome glass icons
 * organized across Frontend, Mobile, Backend, and DevOps & Tools.
 */
export default function SkillsSection() {
  return (
    <div id="skills" className="skills-block">
      {/* Part B Heading */}
      <h2 className="section-main-heading">
        <span>{skillsHeader.heading}</span>
      </h2>

      {/* Categorized Skills */}
      <div className="skills-categories-wrapper">
        {skillsCategories.map((cat) => (
          <div key={cat.id} className="skill-category-group">
            <div className="skill-category-title-bar">
              <h3 className="skill-category-title">{cat.title}</h3>
              <div className="skill-category-line" />
            </div>

            <div className="skills-row-grid">
              {cat.skills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
