import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { TechIcon } from './TechIcons';
import { useCursor } from '../context/CursorContext';

/**
 * TechnologyCard Component
 * Premium rectangular showcase cell with large monochrome logo,
 * clear typography, subtle index tag, and interactive spring hover effects.
 */
export default function TechnologyCard({ skill, index }) {
  const { setCursorVariant } = useCursor();
  const cardRef = useRef(null);

  // Mouse tilt / sheen coordinates for desktop hover
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 260 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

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

  // Staggered cell entrance animation
  const cellVariants = {
    hidden: {
      opacity: 0,
      y: 18,
      scale: 0.94
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.045,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  // Logo animation variants
  const logoVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.45,
        delay: 0.1 + index * 0.045,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  // Subtle alternating rotation on hover (-3 deg or +3 deg)
  const hoverRotation = index % 2 === 0 ? 3.5 : -3.5;

  return (
    <motion.div
      ref={cardRef}
      className="tech-showcase-card"
      variants={cellVariants}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="article"
      aria-label={skill.name}
    >
      {/* Moving Soft Monochrome Glass Reflection */}
      <motion.div
        className="tech-card-sheen"
        style={{
          background: useTransform(
            [sheenX, sheenY],
            ([x, y]) => `radial-gradient(circle 120px at ${x} ${y}, rgba(255, 255, 255, 0.15) 0%, transparent 80%)`
          )
        }}
        aria-hidden="true"
      />

      {/* Decorative Micro Index Indicator */}
      <div className="tech-card-meta">
        <span className="tech-card-index">0{index + 1}</span>
      </div>

      {/* Large Monochrome Technology Logo */}
      <motion.div
        className="tech-card-icon-wrap"
        variants={logoVariants}
        whileHover={{ scale: 1.1, rotate: hoverRotation }}
        transition={{ type: 'spring', stiffness: 350, damping: 20 }}
      >
        <TechIcon name={skill.icon || skill.name} size={40} className="tech-card-icon" />
      </motion.div>

      {/* Technology Name */}
      <motion.div
        className="tech-card-label-wrap"
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.4, delay: 0.15 + index * 0.045 }}
      >
        <h4 className="tech-card-name">{skill.name}</h4>
      </motion.div>
    </motion.div>
  );
}
