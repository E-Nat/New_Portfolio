import React from 'react';
import { motion } from 'framer-motion';
import SkillsSection from './SkillsSection';
import { aboutMeContent } from '../data/skills';
import '../styles/about-skills.css';

/**
 * AboutSection Component (Section 2 — About Me & My Skills)
 * Features progressive paragraph reveals, smooth section transitions,
 * and staggered circular skill animations.
 */
export default function AboutSection() {
  const paragraphVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: i * 0.12,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  };

  return (
    <section id="about" className="about-skills-section full-page-section">
      {/* Subtle Monochrome Grid Layer */}
      <div className="section-grid-bg" aria-hidden="true" />

      <div className="container about-skills-container">
        {/* Part A — About Me */}
        <div className="about-me-block">
          <motion.h2
            className="section-main-heading"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span>{aboutMeContent.heading}</span>
          </motion.h2>

          <div className="about-paragraphs">
            {aboutMeContent.paragraphs.map((p, idx) => (
              <motion.p
                key={idx}
                custom={idx}
                variants={paragraphVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
                className={`about-paragraph ${idx === 0 ? 'lead' : ''}`}
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>

        {/* Part B — My Technical Skills */}
        <SkillsSection />
      </div>
    </section>
  );
}
