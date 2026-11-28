import React from 'react';
import { motion } from 'motion/react';
import { Code2, Terminal } from 'lucide-react';
import TechnologyCard from './TechnologyCard';
import { skillsCategories, skillsHeader, trainingSection } from '../data/skills';
import { useCursor } from '../context/CursorContext';

/**
 * Decorative Intersection Cross Symbol
 * Recreates the plus-shaped intersection detail from the design reference.
 */
function GridCross({ position = 'tl', delay = 0.2 }) {
  return (
    <motion.span
      className={`grid-cross grid-cross-${position}`}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 0.8, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </motion.span>
  );
}

/**
 * SkillsSection Component (Section 02 — Part B)
 * Animated Technology Showcase Grid with large monochrome logos,
 * rectangular cells, thin dividing borders, and intersection crosses.
 */
export default function SkillsSection() {
  const { setCursorVariant } = useCursor();

  const trainingIconMap = {
    terminal: Terminal,
    code: Code2
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  const trainingContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.08
      }
    }
  };

  const trainingCardVariants = {
    hidden: { opacity: 0, y: 18, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <div className="skills-block">
      {/* Section Heading with Slide Reveal */}
      <motion.div
        className="skills-heading-wrapper"
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="section-main-heading">
          <span>{skillsHeader.heading}</span>
        </h2>
        {skillsHeader.subtitle && (
          <p className="skills-sub-lead">{skillsHeader.subtitle}</p>
        )}
      </motion.div>

      {/* Categorized Technology Showcase Grids */}
      <div className="skills-showcase-categories">
        {skillsCategories.map((cat, catIdx) => (
          <div key={cat.id} className="tech-category-section">
            {/* Category Header with Title and Divider */}
            <motion.div
              className="tech-category-header"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: catIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="tech-category-title-wrap">
                <span className="tech-category-dot" aria-hidden="true" />
                <h3 className="tech-category-title">{cat.title}</h3>
                <span className="tech-category-count">{cat.skills.length} Technologies</span>
              </div>
              <div className="tech-category-rule" />
            </motion.div>

            {/* Rectangular Grid Wrapper with Decorative Corner Crosses */}
            <div className={`tech-grid-shell tech-grid-${cat.id}`}>
              {/* Corner & Boundary Intersection Crosses */}
              <GridCross position="tl" delay={0.15 + catIdx * 0.05} />
              <GridCross position="tr" delay={0.2 + catIdx * 0.05} />
              <GridCross position="bl" delay={0.25 + catIdx * 0.05} />
              <GridCross position="br" delay={0.3 + catIdx * 0.05} />
              {cat.skills.length <= 2 && (
                <>
                  <GridCross position="tc" delay={0.22 + catIdx * 0.05} />
                  <GridCross position="bc" delay={0.28 + catIdx * 0.05} />
                </>
              )}

              {/* Grid Cells */}
              <motion.div
                className={`tech-showcase-grid grid-cols-${cat.skills.length <= 2 ? '2' : '4'}`}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.15 }}
              >
                {cat.skills.map((skill, index) => (
                  <TechnologyCard
                    key={skill.name}
                    skill={skill}
                    index={index}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        ))}
      </div>

      {/* Compact Training & Learning Area */}
      <div className="training-learning-block">
        <motion.div
          className="tech-category-header"
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="tech-category-title-wrap">
            <span className="tech-category-dot" aria-hidden="true" />
            <h3 className="tech-category-title">{trainingSection.title}</h3>
            <span className="tech-category-count">{trainingSection.items.length} Programs</span>
          </div>
          <div className="tech-category-rule" />
        </motion.div>

        <motion.div
          className="training-cards-grid"
          variants={trainingContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {trainingSection.items.map((item) => {
            const IconComponent = trainingIconMap[item.icon] || Code2;
            return (
              <motion.article
                key={item.id}
                className="training-glass-card"
                variants={trainingCardVariants}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <div className="training-card-left">
                  <div className="training-card-icon" aria-hidden="true">
                    <IconComponent size={18} strokeWidth={1.8} />
                  </div>
                  <div className="training-card-info">
                    <h4 className="training-card-title">{item.title}</h4>
                    <p className="training-card-provider">{item.provider}</p>
                  </div>
                </div>
                <span className="training-card-year">{item.year}</span>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
