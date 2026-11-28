import React from 'react';
import { TechIcon } from './TechIcons';

/**
 * SkillCard Component
 * Displays a single technology with a circular monochrome glass container,
 * centered icon, subtle reflection sheen, and title label.
 */
export default function SkillCard({ skill }) {
  return (
    <div className="skill-card-item" title={skill.name}>
      <div className="skill-circle-container">
        {/* Subtle glass reflection sheen */}
        <div className="skill-circle-sheen" />
        <TechIcon name={skill.icon} size={28} />
      </div>
      <span className="skill-card-label">{skill.name}</span>
    </div>
  );
}
