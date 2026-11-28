import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { GraduationCap, Code2, Sparkles, BookOpen, Layers } from 'lucide-react';
import { educationData } from '../data/education';
import { useCursor } from '../context/CursorContext';
import '../styles/education.css';

/**
 * Decorative Intersection Cross Symbol
 */
function EducationGridCross({ position = 'tl', delay = 0.2 }) {
  return (
    <motion.span
      className={`edu-grid-cross edu-grid-cross-${position}`}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 0.75, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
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
 * Education Component (Section: My Education ↘)
 * Minimal monochrome Liquid Glass showcase of academic background,
 * featuring staggered word reveals, spring-animated graduation badge,
 * and a tactile 3D perspective glass card.
 */
export default function Education() {
  const { setCursorVariant } = useCursor();
  const cardRef = useRef(null);

  // Mouse tilt / sheen coordinates for the Liquid Glass card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 240 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ['10%', '90%']);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ['10%', '90%']);

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    setCursorVariant('hover');
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setCursorVariant('default');
  };

  // Headline staggered words
  const words = educationData.headline.split(' ');

  const wordVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: 0.2 + i * 0.08,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  };

  // Card slide from right
  const cardSlideVariant = {
    hidden: { opacity: 0, x: 40, scale: 0.96 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.75,
        delay: 0.3,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="education" className="education-section full-page-section">
      {/* Background Architectural Grid Accent */}
      <div className="edu-grid-bg" aria-hidden="true" />

      <div className="container education-container">
        {/* Editorial Two-Column Split Layout */}
        <div className="education-grid">
          {/* Left Column: Heading, Headline, & Academic Facts */}
          <div className="edu-left-column">
            {/* 1. Academic Tag & Section Heading (Reveals from bottom to top) */}
            <motion.div
              className="edu-badge-wrapper"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="edu-badge">
                <GraduationCap size={15} />
                <span>{educationData.sectionTag}</span>
              </div>
            </motion.div>

            <motion.h2
              className="section-main-heading edu-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span>{educationData.heading}</span>
            </motion.h2>

            {/* 2. Main Headline (Staggered Word Reveal) */}
            <h3 className="edu-headline" aria-label={educationData.headline}>
              {words.map((word, wIdx) => (
                <motion.span
                  key={wIdx}
                  custom={wIdx}
                  variants={wordVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.05 }}
                  className="edu-headline-word"
                >
                  {word}&nbsp;
                </motion.span>
              ))}
            </h3>

            {/* 3. Academic Status Badges / Key Facts */}
            <motion.div
              className="edu-facts-group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {educationData.keyFacts.map((fact) => (
                <div key={fact.id} className="edu-fact-pill">
                  <div className="edu-fact-indicator" aria-hidden="true" />
                  <div className="edu-fact-body">
                    <span className="edu-fact-label">{fact.label}</span>
                    <span className="edu-fact-val">{fact.value}</span>
                  </div>
                  <span className="edu-fact-badge">{fact.badge}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: One Elegant Monochrome Liquid Glass Card */}
          <div className="edu-right-column">
            <motion.div
              ref={cardRef}
              className="edu-glass-card-shell"
              variants={cardSlideVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              style={{
                rotateX,
                rotateY,
                transformPerspective: 1000
              }}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* Corner Intersection Crosses */}
              <EducationGridCross position="tl" delay={0.4} />
              <EducationGridCross position="tr" delay={0.45} />
              <EducationGridCross position="bl" delay={0.5} />
              <EducationGridCross position="br" delay={0.55} />

              {/* Dynamic Glass Sheen Reflection */}
              <motion.div
                className="edu-glass-sheen"
                style={{
                  background: useTransform(
                    [sheenX, sheenY],
                    ([x, y]) => `radial-gradient(circle 240px at ${x} ${y}, rgba(255, 255, 255, 0.18) 0%, transparent 80%)`
                  )
                }}
                aria-hidden="true"
              />

              {/* Card Header with Academic Status Indicator */}
              <div className="edu-card-top-bar">
                <div className="edu-card-status">
                  <span className="status-dot" />
                  <span className="edu-card-status-text">Academic Status: Active</span>
                </div>
                <div className="edu-card-tag">CSE Major</div>
              </div>

              {/* Card Main Body */}
              <div className="edu-card-body">
                {/* Graduation Icon Badge (Fades & Scales with Spring) */}
                <motion.div
                  className="edu-card-icon-emblem"
                  initial={{ opacity: 0, scale: 0.4, rotate: -12 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20, delay: 0.4 }}
                >
                  <GraduationCap size={28} className="edu-cap-icon" />
                </motion.div>

                {/* Academic Focus Title */}
                <h4 className="edu-card-title">Computer Science & Engineering</h4>
                <p className="edu-card-subtitle">Senior Undergraduate • Focus on Software & Web</p>

                {/* Progressive Description Paragraphs */}
                <div className="edu-description-stack">
                  {educationData.description.map((para, pIdx) => (
                    <motion.p
                      key={pIdx}
                      className="edu-desc-paragraph"
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.5, delay: 0.45 + pIdx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>

                {/* Academic Focus Pill Tags */}
                <div className="edu-focus-pills-row">
                  {educationData.focusPills.map((pill, idx) => (
                    <span key={idx} className="edu-focus-pill">
                      #{pill.replace(/\s+/g, '')}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
