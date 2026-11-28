import React from 'react';
import { motion } from 'framer-motion';
import SkillCard from './SkillCard';
import { skillsCategories, skillsHeader } from '../data/skills';

/**
 * SkillsSection Component (Part B)
 * Displays "My Skills ↘" with circular monochrome glass icons
 * organized across Frontend, Mobile, Backend, and DevOps & Tools
 * with staggered entrance animations.
 */
export default function SkillsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05
      }
    }
  };

  return (
    <div id="skills" className="skills-block">
      {/* Part B Heading with slide reveal */}
      <motion.h2
        className="section-main-heading"
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <span>{skillsHeader.heading}</span>
      </motion.h2>

      {/* Categorized Skills */}
      <div className="skills-categories-wrapper">
        {skillsCategories.map((cat) => (
          <div key={cat.id} className="skill-category-group">
            <motion.div
              className="skill-category-title-bar"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="skill-category-title">{cat.title}</h3>
              <div className="skill-category-line" />
            </motion.div>

            <motion.div
              className="skills-row-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.15 }}
            >
              {cat.skills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
