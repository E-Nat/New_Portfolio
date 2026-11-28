import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Folder, FileCode, Layers, Sparkles } from 'lucide-react';
import { useCursor } from '../context/CursorContext';
import '../styles/folder.css';

/**
 * FolderVisual Component
 * Elegant Liquid Glass portfolio folder with 3D perspective tilt,
 * spring return physics, moving dynamic reflection sheen, and floating animation.
 */
export default function FolderVisual() {
  const { setCursorVariant } = useCursor();
  const cardRef = useRef(null);

  // Mouse tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 280 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);

  // Dynamic moving reflection highlight
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ['20%', '80%']);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ['20%', '80%']);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setCursorVariant('default');
  };

  return (
    <div
      ref={cardRef}
      className="folder-container"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setCursorVariant('hover')}
    >
      <motion.div
        className="folder-floating-wrapper"
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1000
        }}
      >
        {/* Soft Ambient Monochrome Glow */}
        <div className="folder-ambient-glow" />

        {/* Floating Accent Badges around folder */}
        <motion.div
          className="folder-floating-badge-1"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.2 }}
        >
          <FileCode size={13} />
          <span>Web Dev</span>
        </motion.div>

        <motion.div
          className="folder-floating-badge-2"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.2 }}
        >
          <Sparkles size={13} />
          <span>Clean Code</span>
        </motion.div>

        {/* Liquid Glass Folder Body */}
        <div className="glass-folder">
          {/* Moving Dynamic Glass Sheen Reflection */}
          <motion.div
            className="folder-glass-sheen"
            style={{
              background: useTransform(
                [sheenX, sheenY],
                ([x, y]) => `radial-gradient(circle 260px at ${x} ${y}, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.04) 50%, transparent 100%)`
              )
            }}
          />

          {/* Top Folder Tab with "My Portfolio" */}
          <div className="folder-tab">
            <span className="folder-tab-dot" />
            <span className="folder-tab-text">My Portfolio</span>
          </div>

          {/* Inner Layer Stack (Frosted Sheets Peeking) */}
          <div className="folder-inner-stack">
            {/* Sheet 1: Main Portfolio Sheet */}
            <div className="folder-sheet-back">
              <div className="folder-sheet-header">
                <div>
                  <h3 className="folder-label-main">Portfolio</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    Curated Works & Projects
                  </p>
                </div>
                <span className="folder-label-tag">v2026.4</span>
              </div>

              {/* Mini Preview Interactive Blocks */}
              <div className="folder-preview-row">
                <motion.div
                  className="folder-preview-card"
                  title="Web Applications"
                  whileHover={{ y: -3, scale: 1.05 }}
                >
                  <Layers size={16} className="folder-preview-icon" />
                  <span className="folder-preview-title">Web Apps</span>
                </motion.div>

                <motion.div
                  className="folder-preview-card"
                  title="Architecture & Clean Code"
                  whileHover={{ y: -3, scale: 1.05 }}
                >
                  <FileCode size={16} className="folder-preview-icon" />
                  <span className="folder-preview-title">Frontend</span>
                </motion.div>

                <motion.div
                  className="folder-preview-card"
                  title="Engineering Projects"
                  whileHover={{ y: -3, scale: 1.05 }}
                >
                  <Folder size={16} className="folder-preview-icon" />
                  <span className="folder-preview-title">Systems</span>
                </motion.div>
              </div>
            </div>

            {/* Front Flap Glass Banner */}
            <div className="folder-front-flap">
              <div className="folder-flap-meta">
                <Folder size={18} strokeWidth={1.8} />
                <div>
                  <div className="folder-flap-title">Selected Works</div>
                  <div className="folder-flap-count">6 Featured Repositories</div>
                </div>
              </div>

              <div className="folder-flap-status">
                <span className="status-dot" />
                <span>Active</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
