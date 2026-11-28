import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'motion/react';
import ceramicHandFront from '../assets/ceramic-hand-front.png';
import ceramicHandBack from '../assets/ceramic-hand-back.png';
import { useCursor } from '../context/CursorContext';
import '../styles/folder.css';

/**
 * FolderVisual Component
 * Large matte-black & frosted-glass 3D portfolio folder gripped on its
 * lower-right edge by a minimal sculptural matte-white 3D ceramic hand.
 */
export default function FolderVisual({ scrollTargetRef }) {
  const { setCursorVariant } = useCursor();
  const stageRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll-linked subtle exit scale & drift as user scrolls away from Home
  const { scrollYProgress } = useScroll({
    target: scrollTargetRef,
    offset: ['start start', 'end start']
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -42]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, shouldReduceMotion ? 1 : 0.92]);

  // Mouse-tracked 3D tilt & moving surface reflection
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 220 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const tiltX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const sheenX = useTransform(smoothX, [-0.5, 0.5], ['15%', '85%']);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ['15%', '85%']);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !stageRef.current || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseEnter = () => {
    setCursorVariant('hover');
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setCursorVariant('default');
  };

  return (
    <motion.div
      ref={stageRef}
      className="hand-folder-stage"
      style={{ y: scrollY, scale: scrollScale }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle monochrome studio backdrop halo */}
      <div className="folder-ambient-glow" aria-hidden="true" />

      {/* Unified 3D Tilting & Hover-Elevating Rig (Folder + White Hand move together) */}
      <motion.div
        className="hand-folder-rig"
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX: tiltX,
                rotateY: tiltY,
                transformPerspective: 1100
              }
        }
        whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Gentle Entrance & Subtle Idle Floating */}
        <motion.div
          className="hand-folder-float"
          initial={
            shouldReduceMotion
              ? { opacity: 1, y: 0, rotateZ: -2 }
              : { opacity: 0, y: 36, rotateZ: -6, rotateX: 7 }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1, y: 0, rotateZ: -2 }
              : {
                  opacity: 1,
                  y: [0, -7, 0],
                  rotateZ: [-2, -1.3, -2],
                  rotateX: 2
                }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  opacity: { duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] },
                  rotateX: { duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] },
                  y: {
                    duration: 5.8,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                    delay: 0.9
                  },
                  rotateZ: {
                    duration: 6.4,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                    delay: 0.9
                  }
                }
          }
        >
          {/* Layer 1 (Back): Simplified sculptural fingers gripping behind folder edge */}
          <img
            src={ceramicHandBack}
            alt=""
            aria-hidden="true"
            className="ceramic-hand-layer ceramic-hand-back"
            draggable={false}
          />

          {/* Layer 2 (Middle): Large Matte-Black & Frosted-Glass 3D Portfolio Folder */}
          <div className="physical-folder-3d" role="img" aria-label="3D matte black Portfolio folder 2026 held by minimal white 3D hand">
            {/* Protruding Top Folder Tab */}
            <div className="physical-folder-tab" aria-hidden="true">
              <span className="physical-tab-label">01 // ARCHIVE</span>
            </div>

            {/* Back Plate & Inner Frosted Sheet Edge */}
            <div className="physical-folder-backplate" aria-hidden="true" />
            <div className="physical-folder-sheets" aria-hidden="true" />

            {/* Front Matte Black & Frosted Glass Cover */}
            <div className="physical-folder-cover">
              {/* Soft Studio Light Reflection */}
              <div className="physical-folder-studio-light" aria-hidden="true" />

              {/* Mouse-Reactive Moving Glass Reflection */}
              <motion.div
                className="folder-glass-sheen"
                style={{
                  background: useTransform(
                    [sheenX, sheenY],
                    ([x, y]) =>
                      `radial-gradient(circle 240px at ${x} ${y}, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.04) 45%, transparent 78%)`
                  )
                }}
                aria-hidden="true"
              />

              {/* Subtle Vertical Spine Highlight */}
              <div className="physical-folder-spine" aria-hidden="true" />

              {/* Folder Cover Typography */}
              <div className="physical-folder-content">
                <div className="physical-folder-top">
                  <p className="physical-folder-subtitle">WEB DEVELOPER</p>
                  <div className="physical-folder-rule" aria-hidden="true" />
                </div>

                <div className="physical-folder-bottom">
                  <h2 className="physical-folder-title">PORTFOLIO</h2>
                  <div className="physical-folder-footer">
                    <span className="physical-folder-meta">EDITION</span>
                    <span className="physical-folder-year">2026</span>
                  </div>
                </div>
              </div>

              {/* Subtle Contact Shadow Cast by White Hand Thumb */}
              <div className="folder-thumb-contact-shadow" aria-hidden="true" />
            </div>
          </div>

          {/* Layer 3 (Front): Minimal White 3D Ceramic Hand Thumb & Wrist Gripping Lower-Right */}
          <img
            src={ceramicHandFront}
            alt="Minimal stylized white 3D sculptural hand gripping black portfolio folder"
            className="ceramic-hand-layer ceramic-hand-front"
            draggable={false}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
