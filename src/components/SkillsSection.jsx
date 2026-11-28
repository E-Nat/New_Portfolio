import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { skillsEditorial } from '../data/skills';
import { useCursor } from '../context/CursorContext';

/**
 * EditorialTechPill
 * Compact outlined Liquid Glass pill that softly fills on hover
 * with subtle scale, lift, and pointer-tracked monochrome reflection.
 */
function EditorialTechPill({ label, variants, shouldReduceMotion }) {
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
    <motion.span
      ref={pillRef}
      className="toc-tech-pill"
      variants={variants}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.045, y: -2 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="listitem"
    >
      <motion.span
        className="toc-pill-sheen"
        style={{
          background: useTransform(
            [sheenX, sheenY],
            ([x, y]) =>
              `radial-gradient(circle 68px at ${x} ${y}, var(--toc-pill-sheen) 0%, transparent 75%)`
          )
        }}
        aria-hidden="true"
      />
      <span className="toc-pill-label">{label}</span>
    </motion.span>
  );
}

/**
 * SkillsSection Component (Section 03 — Skills)
 * Editorial Table-of-Contents inspired asymmetric showcase:
 * Left: Oversized "TECH / STACK ↘" typography & short description.
 * Right: Grouped technology categories with sequential Liquid Glass pills.
 */
export default function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  const headingVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.035,
        delayChildren: shouldReduceMotion ? 0 : 0.06
      }
    }
  };

  const charVariants = {
    hidden: shouldReduceMotion ? { y: '0%', opacity: 1 } : { y: '112%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const groupListVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.14
      }
    }
  };

  const groupItemVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: shouldReduceMotion ? 0 : 0.032,
        delayChildren: shouldReduceMotion ? 0 : 0.04
      }
    }
  };

  const pillVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.94 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <div className="skills-toc-layout">
      {/* LEFT SIDE: Oversized Editorial Heading & Description */}
      <div className="skills-toc-left">
        <motion.span
          className="skills-toc-kicker"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {skillsEditorial.indexTag}
        </motion.span>

        <motion.h2
          className="skills-toc-heading"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          aria-label="TECH STACK"
        >
          {skillsEditorial.lines.map((line, lineIdx) => (
            <span key={line} className="skills-toc-line">
              {line.split('').map((char, charIdx) => (
                <span key={`${lineIdx}-${charIdx}`} className="skills-char-mask">
                  <motion.span variants={charVariants} className="skills-char-span">
                    {char}
                  </motion.span>
                </span>
              ))}
              {lineIdx === skillsEditorial.lines.length - 1 && (
                <span className="skills-char-mask skills-arrow-mask" aria-hidden="true">
                  <motion.span variants={charVariants} className="skills-char-span">
                    <motion.span
                      className="skills-toc-arrow"
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { x: [0, 3, 0], y: [0, 3, 0] }
                      }
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 0.7
                      }}
                    >
                      {skillsEditorial.arrow}
                    </motion.span>
                  </motion.span>
                </span>
              )}
            </span>
          ))}
        </motion.h2>

        <motion.p
          className="skills-toc-desc"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          {skillsEditorial.description}
        </motion.p>
      </div>

      {/* RIGHT SIDE: Grouped Editorial Categories & Technology Pills */}
      <motion.div
        className="skills-toc-right"
        variants={groupListVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
      >
        {skillsEditorial.groups.map((group) => (
          <motion.div
            key={group.id}
            className="skills-toc-group"
            variants={groupItemVariants}
          >
            <div className="skills-toc-group-header">
              <span className="skills-toc-group-num">{group.number}</span>
              <h3 className="skills-toc-group-title">{group.title}</h3>
            </div>

            <div
              className="skills-toc-pills"
              role="list"
              aria-label={`${group.title} technologies`}
            >
              {group.items.map((tech) => (
                <EditorialTechPill
                  key={tech}
                  label={tech}
                  variants={pillVariants}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
