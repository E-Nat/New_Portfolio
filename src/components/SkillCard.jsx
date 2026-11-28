import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { TechIcon } from './TechIcons';
import { useCursor } from '../context/CursorContext';

/**
 * SkillCard Component
 * Circular monochrome glass container with pointer-following dynamic reflection,
 * spring-based rotation on hover, and custom cursor expansion.
 */
export default function SkillCard({ skill }) {
  const { setCursorVariant } = useCursor();
  const circleRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const sheenX = useTransform(smoothX, [-0.5, 0.5], ['20%', '80%']);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ['20%', '80%']);

  const handleMouseMove = (e) => {
    if (!circleRef.current) return;
    const rect = circleRef.current.getBoundingClientRect();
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
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        ref={circleRef}
        className="skill-circle-container"
        onMouseMove={handleMouseMove}
        whileHover={{ scale: 1.08, rotate: 4 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 350, damping: 20 }}
      >
        {/* Pointer-following reflection sheen */}
        <motion.div
          className="skill-circle-sheen"
          style={{
            background: useTransform(
              [sheenX, sheenY],
              ([x, y]) => `radial-gradient(circle 60px at ${x} ${y}, rgba(255, 255, 255, 0.25) 0%, transparent 80%)`
            )
          }}
        />
        <TechIcon name={skill.icon} size={28} />
      </motion.div>
      <span className="skill-card-label">{skill.name}</span>
    </motion.div>
  );
}
