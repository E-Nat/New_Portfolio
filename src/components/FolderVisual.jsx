import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'motion/react';
import handFrontImg from '../assets/hand-front.png';
import handBackImg from '../assets/hand-back.png';
import { useCursor } from '../context/CursorContext';
import '../styles/folder.css';

/**
 * FolderVisual Component
 * 3D physical matte-black & frosted-glass portfolio folder held from the
 * right-bottom side by a realistic human hand.
 * Features entrance choreography, subtle idle float, mouse-reactive 3D tilt,
 * hover elevation + moving glass reflection, and scroll-linked parallax.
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

      {/* Unified 3D Tilting & Hover-Elevating Rig (Folder + Hand remain attached) */}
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
        {/* Subtle Idle Floating & Initial Folder Slide-Up + Rotation */}
        <motion.div
          className="hand-folder-float"
          initial={
            shouldReduceMotion
              ? { opacity: 1, y: 0, rotateZ: -2.5 }
              : { opacity: 0, y: 42, rotateZ: -7.5, rotateX: 8 }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1, y: 0, rotateZ: -2.5 }
              : {
                  opacity: 1,
                  y: [0, -7, 0],
                  rotateZ: [-2.5, -1.7, -2.5],
                  rotateX: 2
                }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  opacity: { duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] },
                  rotateX: { duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] },
                  y: {
                    duration: 5.8,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                    delay: 0.95
                  },
                  rotateZ: {
                    duration: 6.4,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                    delay: 0.95
                  }
                }
          }
        >
          {/* Layer 1 (Back): Index knuckle behind right folder edge */}
          <motion.img
            src={handBackImg}
            alt=""
            aria-hidden="true"
            className="hand-layer hand-layer-back"
            draggable={false}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Layer 2 (Middle): Physical 3D Matte-Black Frosted Portfolio Folder */}
          <div className="physical-folder-3d" role="img" aria-label="3D Portfolio Folder 2026 held in hand">
            {/* Protruding Top Folder Tab */}
            <div className="physical-folder-tab" aria-hidden="true">
              <span className="physical-tab-label">ARCHIVE // 01</span>
            </div>

            {/* Back Plate & Inner Frosted Paper Edge Thickness */}
            <div className="physical-folder-backplate" aria-hidden="true" />
            <div className="physical-folder-sheets" aria-hidden="true" />

            {/* Front Matte Charcoal & Frosted Glass Cover */}
            <div className="physical-folder-cover">
              {/* Studio Diagonal Reflection */}
              <div className="physical-folder-studio-light" aria-hidden="true" />

              {/* Mouse-Reactive Glass Sheen */}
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

              {/* Subtle Vertical Matte Spine Crease */}
              <div className="physical-folder-spine" aria-hidden="true" />

              {/* Editorial Cover Typography */}
              <div className="physical-folder-content">
                <div className="physical-folder-top">
                  <p className="physical-folder-subtitle">
                    WEB DEVELOPER | SOFTWARE ENGINEERING
                  </p>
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

              {/* Natural Contact Shadow Cast by Thumb onto Folder Surface */}
              <motion.div
                className="folder-thumb-contact-shadow"
                aria-hidden="true"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>

          {/* Layer 3 (Front): Realistic Human Thumb, Palm & Forearm Gripping Folder */}
          <motion.img
            src={handFrontImg}
            alt="Human hand holding dark 3D portfolio folder"
            className="hand-layer hand-layer-front"
            draggable={false}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
