import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { Cpu } from 'lucide-react';
import { TechIcon } from './TechIcons';
import { skillRows, skillsHeader } from '../data/skills';
import { useCursor } from '../context/CursorContext';

/**
 * SkillPill Component
 * Compact monochrome Liquid Glass technology pill with sequential entrance,
 * restrained scale + lift hover, brightened border, and pointer-tracked sheen.
 */
function SkillPill({ skill, variants, shouldReduceMotion }) {
  const { setCursorVariant } = useCursor();
  const pillRef = useRef(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 26, stiffness: 260 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const sheenX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !pillRef.current || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = pillRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseEnter = () => {
    setCursorVariant('hover');
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setCursorVariant('default');
  };

  return (
    <motion.div
      ref={pillRef}
      className="skill-glass-pill"
      variants={variants}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -3 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="listitem"
    >
      {/* Subtle Moving Monochrome Glass Reflection */}
      <motion.span
        className="skill-pill-sheen"
        style={{
          background: useTransform(
            [sheenX, sheenY],
            ([x, y]) =>
              `radial-gradient(circle 72px at ${x} ${y}, var(--skill-pill-sheen) 0%, transparent 75%)`
          )
        }}
        aria-hidden="true"
      />

      <span className="skill-pill-icon" aria-hidden="true">
        <TechIcon name={skill.icon || skill.name} size={15} />
      </span>
      <span className="skill-pill-label">{skill.name}</span>
    </motion.div>
  );
}

/**
 * SkillsSection Component (Section 03 — Skills)
 * Minimal two-row animated Liquid Glass technology showcase on desktop,
 * wrapping gracefully on tablet and mobile without horizontal overflow.
 */
export default function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  const pillVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 0, y: 16, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const getRowVariants = (rowIndex) => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.045,
        delayChildren: shouldReduceMotion ? 0 : 0.14 + rowIndex * 0.24
      }
    }
  });

  return (
    <div className="skills-block skills-two-row-showcase">
      {/* Centered Editorial Heading with Subtle Arrow Motion */}
      <motion.div
        className="skills-heading-wrapper skills-centered-header"
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="section-tag">
          <Cpu size={13} />
          <span>{skillsHeader.tag}</span>
        </div>

        <h2 className="section-main-heading skills-showcase-title">
          <span>{skillsHeader.title}</span>
          <motion.span
            className="heading-arrow"
            aria-hidden="true"
            animate={
              shouldReduceMotion
                ? undefined
                : { x: [0, 2.5, 0], y: [0, 2.5, 0] }
            }
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            {skillsHeader.arrow}
          </motion.span>
        </h2>

        <p className="skills-sub-lead">{skillsHeader.subtitle}</p>
      </motion.div>

      {/* Two-Row Liquid Glass Technology Showcase */}
      <div className="skills-rows-stack">
        {skillRows.map((row, rowIndex) => (
          <motion.div
            key={row.id}
            className="skills-pill-row"
            variants={getRowVariants(rowIndex)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            role="list"
            aria-label={row.label}
          >
            {row.items.map((skill) => (
              <SkillPill
                key={skill.name}
                skill={skill}
                variants={pillVariants}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
