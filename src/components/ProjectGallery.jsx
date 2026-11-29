import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ExternalLink,
  GitFork,
  Lock,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
  Code2,
  Layers
} from 'lucide-react';
import { useCursor } from '../context/CursorContext';
import '../styles/project-gallery.css';

/* ─────────────────────────────────────────────────────────────────────────────
   HELPER — resolve the right category label for filter matching
───────────────────────────────────────────────────────────────────────────── */
const resolveCategory = (p) => p.filterCategory || p.category;

/* ─────────────────────────────────────────────────────────────────────────────
   STATUS BADGE
───────────────────────────────────────────────────────────────────────────── */
function StatusBadge({ label }) {
  if (!label) return null;
  const cls =
    label === 'IN DEVELOPMENT'
      ? 'pg-badge pg-badge--dev'
      : label === 'COMPLETED'
      ? 'pg-badge pg-badge--done'
      : label === 'PRIVATE'
      ? 'pg-badge pg-badge--private'
      : 'pg-badge';
  return <span className={cls}>{label}</span>;
}

/* ─────────────────────────────────────────────────────────────────────────────
   LIGHTBOX MODAL — for projects with galleries
───────────────────────────────────────────────────────────────────────────── */
function Lightbox({ project, onClose }) {
  const [idx, setIdx] = useState(0);
  const images = project.gallery || [project.image];
  const shouldReduceMotion = useReducedMotion();

  const prev = useCallback(
    () => setIdx((i) => (i > 0 ? i - 1 : images.length - 1)),
    [images.length]
  );
  const next = useCallback(
    () => setIdx((i) => (i < images.length - 1 ? i + 1 : 0)),
    [images.length]
  );

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  return (
    <AnimatePresence>
      <motion.div
        className="pg-lightbox-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
        onClick={onClose}
      >
        <motion.div
          className="pg-lightbox-modal"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="pg-lightbox-header">
            <div className="pg-lightbox-title-wrap">
              <span className="pg-lightbox-kicker">PREVIEW</span>
              <h3 className="pg-lightbox-title">{project.title}</h3>
            </div>
            <button className="pg-lightbox-close" onClick={onClose} aria-label="Close gallery">
              <X size={16} />
            </button>
          </div>

          {/* Image viewport */}
          <div className="pg-lightbox-viewport">
            <AnimatePresence mode="wait">
              <motion.img
                key={idx}
                src={images[idx]}
                alt={`${project.title} screenshot ${idx + 1}`}
                className="pg-lightbox-img"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                draggable={false}
              />
            </AnimatePresence>
          </div>

          {/* Footer nav */}
          {images.length > 1 && (
            <div className="pg-lightbox-footer">
              <span className="pg-lightbox-counter">
                {idx + 1} / {images.length}
              </span>
              <div className="pg-lightbox-controls">
                <button className="pg-lb-nav" onClick={prev} aria-label="Previous">
                  <ChevronLeft size={16} />
                </button>
                <button className="pg-lb-nav" onClick={next} aria-label="Next">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MOBILE PROJECT DETAIL DRAWER — tapped on mobile
───────────────────────────────────────────────────────────────────────────── */
function MobileDrawer({ project, onClose }) {
  const shouldReduceMotion = useReducedMotion();
  const hasPublicDemo = !project.isPrivateRepo && project.liveUrl && !project.liveUrl.includes('example.com');
  const hasPublicCode = !project.isPrivateRepo && project.githubUrl && !project.githubUrl.includes('example.com');
  const hasRepositories = project.repositories && project.repositories.length > 0;

  return (
    <AnimatePresence>
      <motion.div
        className="pg-drawer-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
        onClick={onClose}
      >
        <motion.div
          className="pg-drawer"
          initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="pg-drawer-handle" />
          <div className="pg-drawer-content">
            <div className="pg-drawer-top">
              <div>
                <p className="pg-drawer-category">{project.category}</p>
                <h3 className="pg-drawer-title">{project.title}</h3>
                {project.subtitle && (
                  <p className="pg-drawer-subtitle">{project.subtitle}</p>
                )}
              </div>
              {project.statusBadge && <StatusBadge label={project.statusBadge} />}
            </div>

            {project.description && (
              <p className="pg-drawer-desc">{project.description}</p>
            )}

            {project.technologies && project.technologies.length > 0 && (
              <div className="pg-drawer-tags">
                {project.technologies.map((t) => (
                  <span key={t} className="pg-tag">{t}</span>
                ))}
              </div>
            )}

            <div className="pg-drawer-actions">
              {hasPublicDemo && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pg-action-btn pg-action-btn--primary"
                >
                  <ExternalLink size={13} />
                  {project.demoLabel || 'View Demo'}
                </a>
              )}
              {hasRepositories &&
                project.repositories.map((repo) => (
                  <a
                    key={repo.label}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pg-action-btn pg-action-btn--ghost"
                  >
                    <GitFork size={13} />
                    {repo.label}
                  </a>
                ))}
              {!hasRepositories && hasPublicCode && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pg-action-btn pg-action-btn--ghost"
                >
                  <GitFork size={13} />
                  View Code
                </a>
              )}
              {project.isPrivateRepo && (
                <span className="pg-action-btn pg-action-btn--locked" aria-label="Private source">
                  <Lock size={13} />
                  Private Source
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SINGLE GALLERY CARD
───────────────────────────────────────────────────────────────────────────── */
function GalleryCard({ project, index, onLightbox, onMobileDetail }) {
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { setCursorVariant } = useCursor();

  const hasPublicDemo = !project.isPrivateRepo && project.liveUrl && !project.liveUrl.includes('example.com');
  const hasPublicCode = !project.isPrivateRepo && project.githubUrl && !project.githubUrl.includes('example.com');
  const hasRepositories = project.repositories && project.repositories.length > 0;
  const isBlurred = project.isBlurredPreview;
  const isLogoMode = project.imageMode === 'logo';

  const overlayVariants = {
    rest: { opacity: 0 },
    hover: { opacity: 1, transition: { duration: shouldReduceMotion ? 0 : 0.28, ease: 'easeOut' } }
  };

  const textVariants = {
    rest: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    hover: (custom) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.32,
        delay: shouldReduceMotion ? 0 : 0.04 * custom,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  };

  const imageVariants = {
    rest: { scale: 1 },
    hover: { scale: shouldReduceMotion ? 1 : (isLogoMode ? 1.04 : 1.05), transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <motion.article
      className="pg-card"
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : Math.min(index * 0.08, 0.4), ease: [0.16, 1, 0.3, 1] }}
      animate={hovered ? 'hover' : 'rest'}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onMouseEnter={() => setCursorVariant('hover')}
      onMouseLeave={() => setCursorVariant('default')}
    >
      {/* ── Image panel ── */}
      <div
        className={`pg-card-image-wrap${isBlurred ? ' pg-card-image-wrap--blurred' : ''}`}
        onClick={() => {
          if (project.gallery && project.gallery.length > 0) {
            onLightbox(project);
          }
        }}
      >
        <motion.div className="pg-card-image-inner" variants={imageVariants}>
          <img
            src={project.image}
            alt={project.title}
            className={`pg-card-img${isLogoMode ? ' pg-card-img--logo' : ''}${isBlurred ? ' pg-card-img--blur' : ''}`}
            style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
            loading="lazy"
            draggable={false}
          />
          {/* Private permanent blur overlay */}
          {isBlurred && (
            <div className="pg-blur-overlay">
              <Lock size={18} />
              <span>Private</span>
            </div>
          )}
        </motion.div>

        {/* Hover overlay — desktop */}
        <motion.div className="pg-card-overlay" variants={overlayVariants}>
          {/* Row 1: category kicker */}
          <motion.p className="pg-overlay-category" variants={textVariants} custom={1}>
            {project.category}
          </motion.p>

          {/* Row 2: title */}
          <motion.h3 className="pg-overlay-title" variants={textVariants} custom={2}>
            {project.title}
          </motion.h3>

          {/* Row 3: description */}
          {project.description && (
            <motion.p className="pg-overlay-desc" variants={textVariants} custom={3}>
              {project.description}
            </motion.p>
          )}

          {/* Row 4: tech tags */}
          {project.technologies && project.technologies.length > 0 && (
            <motion.div className="pg-overlay-tags" variants={textVariants} custom={4}>
              {project.technologies.slice(0, 5).map((t) => (
                <span key={t} className="pg-tag">{t}</span>
              ))}
            </motion.div>
          )}

          {/* Row 5: action buttons */}
          <motion.div className="pg-overlay-actions" variants={textVariants} custom={5}>
            {hasPublicDemo && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pg-action-btn pg-action-btn--primary"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={12} />
                {project.demoLabel || 'View Demo'}
              </a>
            )}
            {hasRepositories &&
              project.repositories.map((repo) => (
                <a
                  key={repo.label}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pg-action-btn pg-action-btn--ghost"
                  onClick={(e) => e.stopPropagation()}
                >
                  <GitFork size={12} />
                  {repo.label}
                </a>
              ))}
            {!hasRepositories && hasPublicCode && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pg-action-btn pg-action-btn--ghost"
                onClick={(e) => e.stopPropagation()}
              >
                <GitFork size={12} />
                Code
              </a>
            )}
            {project.isPrivateRepo && (
              <span className="pg-action-btn pg-action-btn--locked">
                <Lock size={12} />
                Private Source
              </span>
            )}
            {project.gallery && project.gallery.length > 0 && (
              <button
                className="pg-action-btn pg-action-btn--ghost"
                onClick={(e) => { e.stopPropagation(); onLightbox(project); }}
              >
                <Eye size={12} />
                Gallery
              </button>
            )}
          </motion.div>
        </motion.div>

        {/* Status badge — always visible in top-left */}
        {project.statusBadge && (
          <div className="pg-card-badge-wrap">
            <StatusBadge label={project.statusBadge} />
          </div>
        )}
      </div>

      {/* ── Mobile info row (always visible on mobile) ── */}
      <div
        className="pg-card-info"
        onClick={() => onMobileDetail(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onMobileDetail(project); }}
        aria-label={`View details for ${project.title}`}
      >
        <div className="pg-card-info-left">
          <span className="pg-card-info-category">{project.category}</span>
          <span className="pg-card-info-title">{project.title}</span>
        </div>
        <div className="pg-card-info-right">
          {project.isPrivateRepo ? (
            <Lock size={13} className="pg-card-info-icon" />
          ) : project.liveUrl && !project.liveUrl.includes('example.com') ? (
            <ExternalLink size={13} className="pg-card-info-icon" />
          ) : (
            <Code2 size={13} className="pg-card-info-icon" />
          )}
        </div>
      </div>
    </motion.article>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN EXPORT — ProjectGallery
───────────────────────────────────────────────────────────────────────────── */
export default function ProjectGallery({ projects }) {
  const [lightboxProject, setLightboxProject] = useState(null);
  const [mobileProject, setMobileProject] = useState(null);

  const handleLightbox = useCallback((project) => setLightboxProject(project), []);
  const handleCloseLightbox = useCallback(() => setLightboxProject(null), []);
  const handleMobileDetail = useCallback((project) => setMobileProject(project), []);
  const handleCloseMobile = useCallback(() => setMobileProject(null), []);

  if (!projects || projects.length === 0) {
    return (
      <div className="pg-empty">
        <Layers size={28} />
        <p>No projects in this category yet.</p>
      </div>
    );
  }

  return (
    <>
      <div className="pg-grid">
        {projects.map((project, index) => (
          <GalleryCard
            key={project.id}
            project={project}
            index={index}
            onLightbox={handleLightbox}
            onMobileDetail={handleMobileDetail}
          />
        ))}
      </div>

      {/* Lightbox */}
      {lightboxProject && (
        <Lightbox project={lightboxProject} onClose={handleCloseLightbox} />
      )}

      {/* Mobile drawer */}
      {mobileProject && (
        <MobileDrawer project={mobileProject} onClose={handleCloseMobile} />
      )}
    </>
  );
}
