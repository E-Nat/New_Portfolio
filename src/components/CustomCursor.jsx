import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useCursor } from '../context/CursorContext';
import '../styles/custom-cursor.css';

/**
 * CustomCursor Component
 * Minimal monochrome cursor with smooth spring follower and soft circular spotlight.
 * Automatically disabled on touch screens and when reduced motion is preferred.
 */
export default function CustomCursor() {
  const { cursorVariant, cursorText } = useCursor();
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Mouse coordinate motion values
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics for following ring & spotlight
  const springConfig = { stiffness: 450, damping: 32 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  const spotlightSpringConfig = { stiffness: 200, damping: 40 };
  const spotlightX = useSpring(mouseX, spotlightSpringConfig);
  const spotlightY = useSpring(mouseY, spotlightSpringConfig);

  useEffect(() => {
    // Check touch screen & reduced motion
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || isReduced) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (isTouchDevice) {
    return null;
  }

  const isProject = cursorVariant === 'project';
  const isHover = cursorVariant === 'hover';

  return (
    <>
      {/* Soft Ambient Spotlight */}
      <motion.div
        className="mouse-spotlight"
        style={{
          x: spotlightX,
          y: spotlightY,
          opacity: isVisible ? 1 : 0
        }}
        aria-hidden="true"
      />

      {/* Immediate Sharp Cursor Dot */}
      <motion.div
        className="cursor-dot"
        style={{
          x: mouseX,
          y: mouseY,
          opacity: isVisible && !isProject ? 1 : 0
        }}
        aria-hidden="true"
      />

      {/* Smooth Following Ring */}
      <motion.div
        className={`cursor-ring ${isHover ? 'cursor-hover' : ''} ${isProject ? 'cursor-project' : ''}`}
        style={{
          x: ringX,
          y: ringY,
          opacity: isVisible ? 1 : 0
        }}
        aria-hidden="true"
      >
        {isProject && (
          <span className="cursor-project-label">
            {cursorText || 'VIEW PROJECT'}
          </span>
        )}
      </motion.div>
    </>
  );
}
