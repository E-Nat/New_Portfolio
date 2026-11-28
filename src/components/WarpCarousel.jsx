import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Github } from './Icons';
import { useCursor } from '../context/CursorContext';
import '../styles/warp-carousel.css';

/**
 * WarpCarousel Component
 * Desktop: Advanced 3D Warp perspective carousel with Y-axis rotation,
 *          depth translateZ recession, drag/touch gestures, and spring physics.
 * Mobile:  Clean stacked single-card view with swipe gestures.
 */
export default function WarpCarousel({ projects }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const { setCursorVariant, setCursorText } = useCursor();

  // Responsive check
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 900);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Safe cyclic navigation
  const count = projects.length;

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < count - 1 ? prev + 1 : 0));
  }, [count]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : count - 1));
  }, [count]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') return;
      if (e.key === 'ArrowRight') handleNext();
      else if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  // Drag / swipe gesture handler
  const handleDragEnd = (e, { offset, velocity }) => {
    const threshold = 50;
    if (offset.x < -threshold || velocity.x < -350) handleNext();
    else if (offset.x > threshold || velocity.x > 350) handlePrev();
  };

  // Compute 3D warp transforms for each card (desktop only)
  const getCardProps = (index) => {
    const diff = index - currentIndex;

    if (diff === 0) {
      return { x: '0%', translateZ: 0, rotateY: 0, scale: 1, opacity: 1, zIndex: 10, isActive: true, isSide: false };
    } else if (diff === 1 || (currentIndex === count - 1 && index === 0)) {
      return { x: '58%', translateZ: -260, rotateY: -28, scale: 0.82, opacity: 0.42, zIndex: 5, isActive: false, isSide: true };
    } else if (diff === -1 || (currentIndex === 0 && index === count - 1)) {
      return { x: '-58%', translateZ: -260, rotateY: 28, scale: 0.82, opacity: 0.42, zIndex: 5, isActive: false, isSide: true };
    } else {
      const isRight = diff > 0 || (currentIndex === count - 1 && index === 0);
      return { x: isRight ? '120%' : '-120%', translateZ: -550, rotateY: isRight ? -50 : 50, scale: 0.65, opacity: 0, zIndex: 1, isActive: false, isSide: false };
    }
  };

  if (!projects || projects.length === 0) return null;

  const project = projects[currentIndex];

  // ─── MOBILE RENDER ────────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <div className="warp-carousel-wrapper">
        {/* Swipeable mobile card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            className="warp-mobile-card"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          >
            {/* Project Image */}
            <div className="warp-mobile-image">
              <span className="warp-category-badge">{project.category}</span>
              <img
                src={project.image}
                alt={project.title}
                className="warp-project-img"
                loading="lazy"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>

            {/* Project Content */}
            <div className="warp-mobile-content">
              <div className="warp-content-header">
                <span className="warp-project-number">
                  #{String(currentIndex + 1).padStart(2, '0')}
                </span>
                {project.featured && (
                  <span className="warp-featured-tag">Featured</span>
                )}
              </div>

              <h3 className="warp-project-title">{project.title}</h3>
              <p className="warp-project-subtitle">{project.subtitle}</p>
              <p className="warp-project-desc">{project.description}</p>

              {/* Tech Pills */}
              <div className="warp-tags-wrapper">
                {project.technologies.map((tech) => (
                  <span key={tech} className="warp-tech-pill">{tech}</span>
                ))}
              </div>

              {/* Actions */}
              <div className="warp-actions-footer">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-action-link"
                  aria-label={`View ${project.title} source code on GitHub`}
                >
                  <Github size={15} />
                  <span>Code</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action-link primary"
                    aria-label={`View ${project.title} live demo`}
                  >
                    <span>Demo</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls */}
        <div className="warp-controls-row">
          <motion.button
            type="button"
            className="warp-nav-btn"
            onClick={handlePrev}
            aria-label="Previous Project"
            whileTap={{ scale: 0.92 }}
          >
            <ChevronLeft size={20} />
          </motion.button>

          <span className="warp-nav-counter">
            {String(currentIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>

          <motion.button
            type="button"
            className="warp-nav-btn"
            onClick={handleNext}
            aria-label="Next Project"
            whileTap={{ scale: 0.92 }}
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>

        <p className="warp-drag-hint">Swipe left / right or use arrows</p>
      </div>
    );
  }

  // ─── DESKTOP RENDER (3D Warp) ─────────────────────────────────────────────
  return (
    <div className="warp-carousel-wrapper" style={{ width: '100%' }}>
      {/* 3D Warp Stage */}
      <motion.div
        className="warp-carousel-stage"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
      >
        {projects.map((proj, idx) => {
          const { x, translateZ, rotateY, scale, opacity, zIndex, isActive, isSide } = getCardProps(idx);

          return (
            <motion.div
              key={proj.id}
              className={`warp-slide-card ${isActive ? 'active-slide' : ''} ${isSide ? 'side-slide' : ''}`}
              animate={{ x, z: translateZ, rotateY, scale, opacity }}
              transition={{ type: 'spring', stiffness: 240, damping: 26, mass: 0.8 }}
              style={{ zIndex, pointerEvents: isActive ? 'auto' : isSide ? 'auto' : 'none' }}
              onClick={() => { if (isSide) setCurrentIndex(idx); }}
              onMouseEnter={() => {
                if (isActive) { setCursorVariant('project'); setCursorText('VIEW PROJECT'); }
                else if (isSide) { setCursorVariant('hover'); }
              }}
              onMouseLeave={() => { setCursorVariant('default'); setCursorText(''); }}
            >
              <div className="warp-card-grid">
                {/* Left: Project Image */}
                <div className="warp-image-column">
                  <span className="warp-category-badge">{proj.category}</span>
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="warp-project-img"
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </div>

                {/* Right: Editorial Details */}
                <div className="warp-content-column">
                  <div>
                    <div className="warp-content-header">
                      <span className="warp-project-number">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      {proj.featured && (
                        <span className="warp-featured-tag">Featured</span>
                      )}
                    </div>

                    <h3 className="warp-project-title">{proj.title}</h3>
                    <p className="warp-project-subtitle">{proj.subtitle}</p>
                    <p className="warp-project-desc">{proj.description}</p>

                    <div className="warp-tags-wrapper">
                      {proj.technologies.map((tech) => (
                        <span key={tech} className="warp-tech-pill">{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="warp-actions-footer">
                    <motion.a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action-link"
                      aria-label={`View ${proj.title} source code on GitHub`}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onMouseEnter={() => { setCursorVariant('hover'); setCursorText(''); }}
                      onMouseLeave={() => { setCursorVariant('project'); setCursorText('VIEW PROJECT'); }}
                    >
                      <Github size={15} />
                      <span>Code</span>
                    </motion.a>

                    {proj.liveUrl && (
                      <motion.a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link primary"
                        aria-label={`View ${proj.title} live demo`}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onMouseEnter={() => { setCursorVariant('hover'); setCursorText(''); }}
                        onMouseLeave={() => { setCursorVariant('project'); setCursorText('VIEW PROJECT'); }}
                      >
                        <span>Demo</span>
                        <ArrowUpRight size={14} />
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* 3D Navigation Controls Bar */}
      <div className="warp-controls-row">
        <motion.button
          type="button"
          className="warp-nav-btn"
          onClick={handlePrev}
          aria-label="Previous Project"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onMouseEnter={() => setCursorVariant('hover')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          <ChevronLeft size={20} />
        </motion.button>

        <span className="warp-nav-counter">
          {String(currentIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>

        <motion.button
          type="button"
          className="warp-nav-btn"
          onClick={handleNext}
          aria-label="Next Project"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onMouseEnter={() => setCursorVariant('hover')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          <ChevronRight size={20} />
        </motion.button>
      </div>

      <p className="warp-drag-hint">Drag, use arrow keys, or click arrows</p>
    </div>
  );
}
