import React from 'react';
import { motion } from 'motion/react';
import { User } from 'lucide-react';
import { aboutMeData } from '../data/aboutMe';
import '../styles/about-me.css';

/**
 * AboutMe Component (Section 02)
 * Minimalist editorial presentation containing strictly one short professional introduction.
 * Features letter-by-letter heading reveals, subtle Liquid Glass framing,
 * and progressive text animations with generous whitespace.
 */
export default function AboutMe() {
  // Heading letter-by-letter animation variants
  const headingContainerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.12
      }
    }
  };

  const charVariants = {
    hidden: { y: '110%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const paragraphVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        delay: 0.25 + i * 0.14,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  };

  const titleWords = aboutMeData.heading.split(' ');

  return (
    <section id="about" className="about-me-section full-page-section">
      {/* Background Architectural Subtle Grid Accent */}
      <div className="about-grid-bg" aria-hidden="true" />

      <div className="container about-editorial-container">
        {/* Minimalist Editorial Liquid Glass Frame */}
        <motion.div
          className="about-editorial-frame"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Top Tag Badge */}
          <div className="about-tag-badge">
            <User size={13} />
            <span>{aboutMeData.sectionTag}</span>
          </div>

          {/* Large Main Heading (Letter-by-Letter) */}
          <motion.h2
            className="about-main-heading"
            variants={headingContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            aria-label={aboutMeData.heading}
          >
            {titleWords.map((word, wIdx) => (
              <span key={wIdx} className="about-title-word">
                {word.split('').map((char, cIdx) => (
                  <span key={cIdx} className="about-char-mask">
                    <motion.span
                      variants={charVariants}
                      className="about-char-span"
                    >
                      {char}
                    </motion.span>
                  </span>
                ))}
                {wIdx < titleWords.length - 1 && <span className="about-title-space">&nbsp;</span>}
              </span>
            ))}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="about-subtitle"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {aboutMeData.subtitle}
          </motion.p>

          {/* Decorative Minimalist Dividing Line */}
          <motion.div
            className="about-editorial-divider"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 0 }}
            aria-hidden="true"
          />

          {/* Description Paragraphs Stack */}
          <div className="about-editorial-text-stack">
            {aboutMeData.description.map((paragraph, idx) => (
              <motion.p
                key={idx}
                custom={idx}
                variants={paragraphVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.05 }}
                className={`about-editorial-p ${idx === 0 ? 'about-editorial-lead' : ''}`}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
