import React from 'react';
import { motion } from 'motion/react';
import { Layout, Code2, Cpu, Users, User, ArrowUpRight, Sparkles, Briefcase, GraduationCap } from 'lucide-react';
import { aboutMeData } from '../data/aboutMe';
import { useCursor } from '../context/CursorContext';
import '../styles/about-me.css';

/**
 * AboutMe Component (Consolidated Section 02)
 * Combines Introduction, Core Strengths (4 Glass Cards),
 * and Experience & Education Timeline into a unified editorial section.
 */
export default function AboutMe() {
  const { setCursorVariant } = useCursor();

  // Helper to map strength card icon
  const getStrengthIcon = (iconName) => {
    switch (iconName) {
      case 'layout':
        return <Layout size={22} />;
      case 'code':
        return <Code2 size={22} />;
      case 'cpu':
        return <Cpu size={22} />;
      case 'users':
      default:
        return <Users size={22} />;
    }
  };

  // Staggered letter-by-letter heading animation
  const headingContainerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.035,
        delayChildren: 0.15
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

  const titleWords = aboutMeData.title.split(' ');

  // Container variants for staggered child cards
  const gridContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="about" className="about-me-section full-page-section">
      {/* Background Architectural Subtle Grid Accent */}
      <div className="about-grid-bg" aria-hidden="true" />

      <div className="container about-me-container">
        {/* ==================================================================
            SECTION HEADER & BADGE
            ================================================================== */}
        <div className="about-section-header">
          <motion.div
            className="about-tag-badge"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <User size={14} />
            <span>{aboutMeData.sectionTag}</span>
          </motion.div>

          <motion.h2
            className="section-main-heading about-main-title"
            variants={headingContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            aria-label={aboutMeData.title}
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
        </div>

        {/* ==================================================================
            PART 01 — INTRODUCTION
            ================================================================== */}
        <div className="about-part about-intro-part">
          <motion.div
            className="about-part-header"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="about-part-num">01</span>
            <span className="about-part-label">INTRODUCTION</span>
          </motion.div>

          <motion.h3
            className="about-intro-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {aboutMeData.intro.heading}
          </motion.h3>

          <div className="about-paragraphs-stack">
            {aboutMeData.intro.paragraphs.map((p, idx) => (
              <motion.p
                key={idx}
                className={`about-paragraph ${idx === 0 ? 'about-paragraph-lead' : ''}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: 0.25 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>

        {/* ==================================================================
            PART 02 — MY STRENGTHS (4 Elegant Glass Cards)
            ================================================================== */}
        <div className="about-part about-strengths-part">
          <motion.div
            className="about-part-header"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="about-part-num">02</span>
            <span className="about-part-label">MY STRENGTHS</span>
          </motion.div>

          <motion.div
            className="about-strengths-grid"
            variants={gridContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
          >
            {aboutMeData.strengths.map((item) => (
              <motion.div
                key={item.id}
                className="about-strength-card"
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  scale: 1.012,
                  transition: { type: 'spring', stiffness: 350, damping: 25 }
                }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                {/* Card Top Row: Monochrome Icon + Number Badge */}
                <div className="strength-card-top">
                  <div className="strength-icon-box" aria-hidden="true">
                    {getStrengthIcon(item.icon)}
                  </div>
                  <span className="strength-num-badge">{item.number}</span>
                </div>

                {/* Card Content */}
                <h4 className="strength-card-title">{item.title}</h4>
                <p className="strength-card-desc">{item.description}</p>

                {/* Bottom Architectural Accent Rule */}
                <div className="strength-card-footer" aria-hidden="true" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ==================================================================
            PART 03 — EXPERIENCE & EDUCATION (Compact Timeline)
            ================================================================== */}
        <div className="about-part about-timeline-part">
          <motion.div
            className="about-part-header"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="about-part-num">03</span>
            <span className="about-part-label">EXPERIENCE & EDUCATION</span>
          </motion.div>

          <div className="about-timeline-wrapper">
            {/* Animated Vertical Track Line */}
            <motion.div
              className="about-timeline-vertical-line"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ originY: 0 }}
              aria-hidden="true"
            />

            {/* Timeline Items */}
            <motion.div
              className="about-timeline-list"
              variants={gridContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
            >
              {aboutMeData.timeline.map((item) => (
                <motion.div
                  key={item.id}
                  className="about-timeline-node"
                  variants={cardVariants}
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  {/* Node Marker Dot */}
                  <div className="about-timeline-marker">
                    <span className="marker-dot" />
                  </div>

                  {/* Node Content Container */}
                  <div className="about-timeline-content-card">
                    <div className="timeline-node-top">
                      <span className="timeline-node-period">{item.period}</span>
                      <span className="timeline-node-type">{item.type}</span>
                    </div>

                    <h4 className="timeline-node-role">{item.role}</h4>
                    <span className="timeline-node-org">{item.organization}</span>
                    <p className="timeline-node-desc">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
