import React, { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowUpRight, Lock, Images, X } from 'lucide-react';
import { Github } from './Icons';
import { useCursor } from '../context/CursorContext';
import '../styles/warp-carousel.css';

/**
 * Monochrome Liquid Glass Lightbox Gallery for inspecting real project screenshots.
 */
function ScreenshotGalleryModal({ galleryState, onClose, onPrev, onNext, shouldReduceMotion }) {
  if (!galleryState) return null;
  const { title, images, index } = galleryState;
  const activeShot = images[index];

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="warp-gallery-backdrop"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`${title} screenshot gallery`}
      >
        <motion.div
          className="warp-gallery-modal"
          initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="warp-gallery-header">
            <div className="warp-gallery-title-wrap">
              <span className="warp-gallery-kicker">Project Preview Gallery</span>
              <h4 className="warp-gallery-title">{title}</h4>
            </div>
            <button
              type="button"
              className="warp-gallery-close"
              onClick={onClose}
              aria-label="Close gallery"
            >
              <X size={18} />
            </button>
          </div>

          <div className="warp-gallery-viewport">
            <img
              src={activeShot.src}
              alt={activeShot.caption || title}
              className="warp-gallery-img"
            />
          </div>

          <div className="warp-gallery-footer">
            <p className="warp-gallery-caption">{activeShot.caption}</p>
            <div className="warp-gallery-controls">
              <button
                type="button"
                className="warp-nav-btn"
                onClick={onPrev}
                disabled={images.length <= 1}
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="warp-nav-counter">
                {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="warp-nav-btn"
                onClick={onNext}
                disabled={images.length <= 1}
                aria-label="Next screenshot"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

/**
 * Shared media panel with category badge and optional blurred private overlay.
 */
function ProjectMediaPanel({ project, className, transitionDuration, shouldReduceMotion }) {
  const isLogo = project.imageMode === 'logo';
  const isBlurred = Boolean(project.isBlurredPreview);

  return (
    <div className={`${className}${isLogo ? ' logo-surface' : ''}${isBlurred ? ' private-preview-surface' : ''}`}>
      <span className="warp-category-badge">{project.category}</span>
      <motion.img
        key={project.id}
        src={project.image}
        alt={isBlurred ? `${project.title} (blurred private preview)` : project.title}
        className={`warp-project-img${isLogo ? ' logo-thumbnail' : ''}${isBlurred ? ' blurred-thumbnail' : ''}`}
        style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
        loading="lazy"
        initial={shouldReduceMotion ? false : { opacity: 0.88, scale: isBlurred ? 1.08 : 1.02 }}
        animate={{ opacity: 1, scale: isBlurred ? 1.06 : 1 }}
        transition={{ duration: transitionDuration, ease: [0.16, 1, 0.3, 1] }}
        onError={(e) => { e.currentTarget.style.display = 'none'; }}
      />
      {isBlurred && (
        <div className="warp-private-overlay" aria-hidden="true">
          <div className="warp-private-overlay-pill">
            <Lock size={13} strokeWidth={2} />
            <span>Private Project</span>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Shared editorial details body rendered inside both desktop and mobile cards.
 */
function ProjectDetailsBody({
  project,
  index,
  shouldReduceMotion,
  isDesktopInteractive,
  setCursorVariant,
  setCursorText,
  onOpenGallery
}) {
  return (
    <>
      <motion.div
        className="warp-content-top"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="warp-content-header">
          <span className="warp-project-number">
            #{String(index + 1).padStart(2, '0')}
          </span>
          <div className="warp-header-badges">
            {project.courseLabel && (
              <span className="warp-course-tag">{project.courseLabel}</span>
            )}
            {project.statusBadge && (
              <span className="warp-status-tag">{project.statusBadge}</span>
            )}
            {project.featured && (
              <span className="warp-featured-tag">Featured</span>
            )}
          </div>
        </div>

        <h3 className="warp-project-title">{project.title}</h3>
        <p className="warp-project-subtitle">
          {project.areas && !project.subtitle.startsWith('Role:')
            ? `Role: ${project.subtitle}`
            : project.subtitle}
        </p>
        {project.description && (
          <p className="warp-project-desc">{project.description}</p>
        )}

        {/* Optional Key Project Areas / Responsibilities */}
        {project.areas && project.areas.length > 0 && (
          <div className="warp-areas-block">
            <span className="warp-meta-kicker">{project.areasLabel || 'Project Areas'}</span>
            <ul className="warp-areas-list">
              {project.areas.map((area) => (
                <li key={area} className="warp-area-item">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Technology Stack Tags */}
        <div className="warp-tags-wrapper">
          {project.technologies.map((tech) => (
            <span key={tech} className="warp-tech-pill">{tech}</span>
          ))}
        </div>

        {/* Optional Training Program Context */}
        {project.training && (
          <div className="warp-training-block">
            <span className="warp-meta-kicker">Training</span>
            <p className="warp-training-text">{project.training}</p>
          </div>
        )}

        {/* Optional Team Credits */}
        {project.team && project.team.length > 0 && (
          <div className="warp-team-block">
            <span className="warp-meta-kicker">Team Credits</span>
            <div className="warp-team-list">
              {project.team.map((member) => (
                <div key={member.name} className="warp-team-member">
                  {member.github ? (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="warp-team-link"
                      aria-label={`${member.name} GitHub profile`}
                    >
                      <span>{member.name}</span>
                      <ArrowUpRight size={10} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="warp-team-name">{member.name}</span>
                  )}
                  <span className="warp-team-role">— {member.role}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      {/* Actions Footer */}
      <motion.div
        className="warp-actions-block"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="warp-actions-footer">
          {project.isPrivateRepo ? (
            <span
              className="project-private-badge"
              title="Source code is private and restricted"
            >
              <Lock size={13} aria-hidden="true" />
              <span>Private Source</span>
            </span>
          ) : project.repositories && project.repositories.length > 0 ? (
            project.repositories.map((repo) => (
              <motion.a
                key={repo.label}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-link"
                aria-label={`View ${project.title} ${repo.label} repository on GitHub`}
                whileHover={shouldReduceMotion || !isDesktopInteractive ? undefined : { scale: 1.03 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                onMouseEnter={() => {
                  if (isDesktopInteractive) { setCursorVariant('hover'); setCursorText(''); }
                }}
                onMouseLeave={() => {
                  if (isDesktopInteractive) { setCursorVariant('project'); setCursorText('VIEW PROJECT'); }
                }}
              >
                <Github size={14} />
                <span>{repo.label}</span>
              </motion.a>
            ))
          ) : (
            project.githubUrl && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-link"
                aria-label={`View ${project.title} source code on GitHub`}
                whileHover={shouldReduceMotion || !isDesktopInteractive ? undefined : { scale: 1.03 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                onMouseEnter={() => {
                  if (isDesktopInteractive) { setCursorVariant('hover'); setCursorText(''); }
                }}
                onMouseLeave={() => {
                  if (isDesktopInteractive) { setCursorVariant('project'); setCursorText('VIEW PROJECT'); }
                }}
              >
                <Github size={15} />
                <span>Code</span>
              </motion.a>
            )
          )}

          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action-link primary"
              aria-label={project.demoLabel ? `${project.demoLabel} for ${project.title}` : `View ${project.title} live demo`}
              whileHover={shouldReduceMotion || !isDesktopInteractive ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              onMouseEnter={() => {
                if (isDesktopInteractive) { setCursorVariant('hover'); setCursorText(''); }
              }}
              onMouseLeave={() => {
                if (isDesktopInteractive) { setCursorVariant('project'); setCursorText('VIEW PROJECT'); }
              }}
            >
              <span>{project.demoLabel || 'Demo'}</span>
              <ArrowUpRight size={14} />
            </motion.a>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <motion.button
              type="button"
              className="project-action-link primary"
              onClick={() => onOpenGallery(project)}
              aria-label={`Preview ${project.title} screenshots`}
              whileHover={shouldReduceMotion || !isDesktopInteractive ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              onMouseEnter={() => {
                if (isDesktopInteractive) { setCursorVariant('hover'); setCursorText(''); }
              }}
              onMouseLeave={() => {
                if (isDesktopInteractive) { setCursorVariant('project'); setCursorText('VIEW PROJECT'); }
              }}
            >
              <Images size={14} />
              <span>Preview Gallery</span>
            </motion.button>
          )}
        </div>

        {project.demoCredit && (
          <p className="warp-demo-credit">{project.demoCredit}</p>
        )}
      </motion.div>
    </>
  );
}

/**
 * WarpCarousel Component
 * Desktop (>= 1200px): Centered 2-column active project with subtle side previews.
 * Tablet (768px-1199px): Centered 2-column active project with side previews hidden.
 * Mobile (< 768px): Clean stacked single-card view with horizontal touch swipe.
 */
export default function WarpCarousel({ projects }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewportMode, setViewportMode] = useState('desktop');
  const [stageHeight, setStageHeight] = useState(null);
  const [galleryState, setGalleryState] = useState(null);
  const activeSlideRef = useRef(null);
  const { setCursorVariant, setCursorText } = useCursor();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateMode = () => {
      const w = window.innerWidth;
      if (w < 768) setViewportMode('mobile');
      else if (w < 1200) setViewportMode('tablet');
      else if (w < 1380) setViewportMode('desktop');
      else setViewportMode('wide-desktop');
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

  // Keep stage height dynamically synced to the active slide so controls never overlap or clip
  useLayoutEffect(() => {
    if (viewportMode === 'mobile') return;
    const el = activeSlideRef.current;
    if (!el) return;

    const syncHeight = () => {
      const h = el.offsetHeight;
      if (h > 0) setStageHeight(h + 8);
    };
    syncHeight();

    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    window.addEventListener('resize', syncHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncHeight);
    };
  }, [safeIndex, viewportMode, count]);

  const handleNext = useCallback(() => {
    if (count <= 1) return;
    setCurrentIndex((prev) => (prev < count - 1 ? prev + 1 : 0));
  }, [count]);

  const handlePrev = useCallback(() => {
    if (count <= 1) return;
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : count - 1));
  }, [count]);

  const handleOpenGallery = useCallback((project) => {
    if (!project.gallery || project.gallery.length === 0) return;
    setGalleryState({
      title: project.title,
      images: project.gallery,
      index: 0
    });
  }, []);

  const handleGalleryNext = useCallback(() => {
    setGalleryState((prev) => {
      if (!prev || prev.images.length <= 1) return prev;
      return { ...prev, index: (prev.index + 1) % prev.images.length };
    });
  }, []);

  const handleGalleryPrev = useCallback(() => {
    setGalleryState((prev) => {
      if (!prev || prev.images.length <= 1) return prev;
      return { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length };
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') return;

      if (galleryState) {
        if (e.key === 'Escape') setGalleryState(null);
        else if (e.key === 'ArrowRight') handleGalleryNext();
        else if (e.key === 'ArrowLeft') handleGalleryPrev();
        return;
      }

      if (e.key === 'ArrowRight') handleNext();
      else if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [galleryState, handleNext, handlePrev, handleGalleryNext, handleGalleryPrev]);

  const handleDragEnd = (e, { offset, velocity }) => {
    const threshold = 48;
    if (offset.x < -threshold || velocity.x < -320) handleNext();
    else if (offset.x > threshold || velocity.x > 320) handlePrev();
  };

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

    // Only show subtle side previews on wide desktop (>= 1380px) where ample width exists without overlapping the main card
    const showSidePreviews = viewportMode === 'wide-desktop' && count > 1;
    const isNext = index === (safeIndex + 1) % count;
    const isPrev = index === (safeIndex - 1 + count) % count;

    if (showSidePreviews && isNext) {
      return {
        x: '104%',
        translateZ: shouldReduceMotion ? 0 : -160,
        rotateY: shouldReduceMotion ? 0 : -12,
        scale: shouldReduceMotion ? 1 : 0.84,
        opacity: 0.32,
        zIndex: 5,
        isActive: false,
        isSide: true
      };
    }

    if (showSidePreviews && isPrev && count > 2) {
      return {
        x: '-104%',
        translateZ: shouldReduceMotion ? 0 : -160,
        rotateY: shouldReduceMotion ? 0 : 12,
        scale: shouldReduceMotion ? 1 : 0.84,
        opacity: 0.32,
        zIndex: 5,
        isActive: false,
        isSide: true
      };
    }

    const diff = index - safeIndex;
    const isRight = diff > 0;
    return {
      x: isRight ? '122%' : '-122%',
      translateZ: shouldReduceMotion ? 0 : -320,
      rotateY: shouldReduceMotion ? 0 : isRight ? -20 : 20,
      scale: shouldReduceMotion ? 1 : 0.74,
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
            <ProjectMediaPanel
              project={activeProject}
              className="warp-mobile-image"
              transitionDuration={0.35}
              shouldReduceMotion={shouldReduceMotion}
            />

            <div className="warp-mobile-content">
              <ProjectDetailsBody
                project={activeProject}
                index={safeIndex}
                shouldReduceMotion={shouldReduceMotion}
                isDesktopInteractive={false}
                setCursorVariant={setCursorVariant}
                setCursorText={setCursorText}
                onOpenGallery={handleOpenGallery}
              />
            </div>
          </motion.div>
        </AnimatePresence>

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

        <ScreenshotGalleryModal
          galleryState={galleryState}
          onClose={() => setGalleryState(null)}
          onPrev={handleGalleryPrev}
          onNext={handleGalleryNext}
          shouldReduceMotion={shouldReduceMotion}
        />
      </div>
    );
  }

  // ─── DESKTOP (>= 1200px) & TABLET (768px-1199px) RENDER ───────────────────
  return (
    <div className="warp-carousel-wrapper">
      <motion.div
        className="warp-carousel-stage"
        style={stageHeight ? { height: `${stageHeight}px` } : undefined}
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
              ref={isActive ? activeSlideRef : undefined}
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
                <ProjectMediaPanel
                  project={proj}
                  className="warp-image-column"
                  transitionDuration={0.38}
                  shouldReduceMotion={shouldReduceMotion}
                />

                <div className="warp-content-column">
                  <ProjectDetailsBody
                    project={proj}
                    index={idx}
                    shouldReduceMotion={shouldReduceMotion}
                    isDesktopInteractive={isActive}
                    setCursorVariant={setCursorVariant}
                    setCursorText={setCursorText}
                    onOpenGallery={handleOpenGallery}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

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

      <ScreenshotGalleryModal
        galleryState={galleryState}
        onClose={() => setGalleryState(null)}
        onPrev={handleGalleryPrev}
        onNext={handleGalleryNext}
        shouldReduceMotion={shouldReduceMotion}
      />
    </div>
  );
}
