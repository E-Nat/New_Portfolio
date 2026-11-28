import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Github } from './Icons';
import { useCursor } from '../context/CursorContext';
import '../styles/warp-carousel.css';

/**
 * WarpCarousel Component
 * Desktop (>= 1200px): Centered 2-column active project with subtle side previews.
 * Tablet (768px-1199px): Centered 2-column active project with side previews hidden.
 * Mobile (< 768px): Clean stacked single-card view with horizontal touch swipe.
 */
export default function WarpCarousel({ projects }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewportMode, setViewportMode] = useState('desktop');
  const { setCursorVariant, setCursorText } = useCursor();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateMode = () => {
      const w = window.innerWidth;
      if (w < 768) setViewportMode('mobile');
      else if (w < 1200) setViewportMode('tablet');
      else setViewportMode('desktop');
    };
    updateMode();
    window.addEventListener('resize', updateMode);
    return () => window.removeEventListener('resize', updateMode);
  }, []);

  const count = projects?.length || 0;
  const safeIndex = count > 0 ? Math.min(currentIndex, count - 1) : 0;

  useEffect(() => {
    setCurrentIndex(0);
  }, [count]);

  const handleNext = useCallback(() => {
    if (count <= 1) return;
    setCurrentIndex((prev) => (prev < count - 1 ? prev + 1 : 0));
  }, [count]);

  const handlePrev = useCallback(() => {
    if (count <= 1) return;
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : count - 1));
  }, [count]);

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

  const handleDragEnd = (e, { offset, velocity }) => {
    const threshold = 48;
    if (offset.x < -threshold || velocity.x < -320) handleNext();
    else if (offset.x > threshold || velocity.x > 320) handlePrev();
  };

  // Compute 3D slide positions (neighbor previews shown cleanly on >= 1200px only)
  const getCardProps = (index) => {
    if (index === safeIndex) {
      return {
        x: '0%',
        translateZ: 0,
        rotateY: 0,
        scale: 1,
        opacity: 1,
        zIndex: 20,
        isActive: true,
        isSide: false
      };
    }

    const showSidePreviews = viewportMode === 'desktop' && count > 1;
    const isNext = index === (safeIndex + 1) % count;
    const isPrev = index === (safeIndex - 1 + count) % count;

    if (showSidePreviews && isNext) {
      return {
        x: '82%',
        translateZ: -240,
        rotateY: -20,
        scale: 0.84,
        opacity: 0.34,
        zIndex: 5,
        isActive: false,
        isSide: true
      };
    }

    if (showSidePreviews && isPrev && count > 2) {
      return {
        x: '-82%',
        translateZ: -240,
        rotateY: 20,
        scale: 0.84,
        opacity: 0.34,
        zIndex: 5,
        isActive: false,
        isSide: true
      };
    }

    const diff = index - safeIndex;
    const isRight = diff > 0;
    return {
      x: viewportMode === 'tablet' ? (isRight ? '32px' : '-32px') : isRight ? '115%' : '-115%',
      translateZ: viewportMode === 'tablet' ? 0 : -450,
      rotateY: viewportMode === 'tablet' ? 0 : isRight ? -36 : 36,
      scale: viewportMode === 'tablet' ? 0.96 : 0.72,
      opacity: 0,
      zIndex: 1,
      isActive: false,
      isSide: false
    };
  };

  if (!projects || count === 0) return null;

  const activeProject = projects[safeIndex];

  // ─── MOBILE RENDER (< 768px) ──────────────────────────────────────────────
  if (viewportMode === 'mobile') {
    return (
      <div className="warp-carousel-wrapper">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            className="warp-mobile-card"
            drag={count > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragEnd={handleDragEnd}
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -28 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Top: Project Image */}
            <div className="warp-mobile-image">
              <span className="warp-category-badge">{activeProject.category}</span>
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="warp-project-img"
                loading="lazy"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>

            {/* Bottom: Opaque Content Panel */}
            <div className="warp-mobile-content">
              <div className="warp-content-header">
                <span className="warp-project-number">
                  #{String(safeIndex + 1).padStart(2, '0')}
                </span>
                {activeProject.featured && (
                  <span className="warp-featured-tag">Featured</span>
                )}
              </div>

              <h3 className="warp-project-title">{activeProject.title}</h3>
              <p className="warp-project-subtitle">{activeProject.subtitle}</p>
              <p className="warp-project-desc">{activeProject.description}</p>

              <div className="warp-tags-wrapper">
                {activeProject.technologies.map((tech) => (
                  <span key={tech} className="warp-tech-pill">{tech}</span>
                ))}
              </div>

              <div className="warp-actions-footer">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-action-link"
                  aria-label={`View ${activeProject.title} source code on GitHub`}
                >
                  <Github size={15} />
                  <span>Code</span>
                </a>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-action-link primary"
                    aria-label={`View ${activeProject.title} live demo`}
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
            disabled={count <= 1}
            aria-label="Previous Project"
            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
          >
            <ChevronLeft size={20} />
          </motion.button>

          <span className="warp-nav-counter">
            {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>

          <motion.button
            type="button"
            className="warp-nav-btn"
            onClick={handleNext}
            disabled={count <= 1}
            aria-label="Next Project"
            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>

        <p className="warp-drag-hint">
          {count > 1 ? 'Swipe horizontally or use arrows' : 'Filtered project view'}
        </p>
      </div>
    );
  }

  // ─── DESKTOP (>= 1200px) & TABLET (768px-1199px) RENDER ───────────────────
  return (
    <div className="warp-carousel-wrapper">
      <motion.div
        className="warp-carousel-stage"
        drag={count > 1 && !shouldReduceMotion ? 'x' : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={handleDragEnd}
      >
        {projects.map((proj, idx) => {
          const { x, translateZ, rotateY, scale, opacity, zIndex, isActive, isSide } = getCardProps(idx);

          return (
            <motion.div
              key={proj.id}
              className={`warp-slide-card ${isActive ? 'active-slide' : ''} ${isSide ? 'side-slide' : ''}`}
              animate={{
                x,
                z: shouldReduceMotion ? 0 : translateZ,
                rotateY: shouldReduceMotion ? 0 : rotateY,
                scale,
                opacity
              }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.15 }
                  : { type: 'spring', stiffness: 250, damping: 28, mass: 0.85 }
              }
              style={{ zIndex, pointerEvents: isActive || isSide ? 'auto' : 'none' }}
              onClick={() => { if (isSide) setCurrentIndex(idx); }}
              onMouseEnter={() => {
                if (isActive) { setCursorVariant('project'); setCursorText('VIEW PROJECT'); }
                else if (isSide) { setCursorVariant('hover'); }
              }}
              onMouseLeave={() => { setCursorVariant('default'); setCursorText(''); }}
              aria-hidden={!isActive && !isSide}
            >
              <div className="warp-card-grid">
                {/* Left: Clean Image Panel */}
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

                {/* Right: Opaque Editorial Details Panel */}
                <div className="warp-content-column">
                  <div className="warp-content-top">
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
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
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
                        whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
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

      {/* Navigation Controls */}
      <div className="warp-controls-row">
        <motion.button
          type="button"
          className="warp-nav-btn"
          onClick={handlePrev}
          disabled={count <= 1}
          aria-label="Previous Project"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
          onMouseEnter={() => setCursorVariant('hover')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          <ChevronLeft size={20} />
        </motion.button>

        <span className="warp-nav-counter">
          {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>

        <motion.button
          type="button"
          className="warp-nav-btn"
          onClick={handleNext}
          disabled={count <= 1}
          aria-label="Next Project"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
          onMouseEnter={() => setCursorVariant('hover')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          <ChevronRight size={20} />
        </motion.button>
      </div>

      <p className="warp-drag-hint">
        {count > 1 ? 'Drag, use arrow keys, or click arrows' : 'Filtered project view'}
      </p>
    </div>
  );
}
