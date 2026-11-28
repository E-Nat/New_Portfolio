import React from 'react';
import { motion } from 'framer-motion';
import { TechIcon } from './TechIcons';

/**
 * SkillCard Component
 * Displays a single technology with a circular monochrome glass container,
 * centered icon, subtle reflection sheen, and interactive hover animation.
 */
export default function SkillCard({ skill }) {
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <motion.div
      className="skill-card-item"
      title={skill.name}
      variants={cardVariants}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="skill-circle-container"
        whileHover={{ scale: 1.08, rotate: 4 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 350, damping: 20 }}
      >
        {/* Subtle glass reflection sheen */}
        <div className="skill-circle-sheen" />
        <TechIcon name={skill.icon} size={28} />
      </motion.div>
      <span className="skill-card-label">{skill.name}</span>
    </motion.div>
  );
}
