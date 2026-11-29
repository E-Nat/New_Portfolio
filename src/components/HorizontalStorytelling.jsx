import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion
} from 'motion/react';
import { ExternalLink, Lock, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Github } from './Icons';
import { useCursor } from '../context/CursorContext';
import '../styles/horizontal-storytelling.css';

const isRealUrl = (url) => Boolean(url && !url.includes('example.com'));
const pad2 = (n) => String(n).padStart(2, '0');
const EASE = [0.16, 1, 0.3, 1];

function StatusBadge({ label }) {
  if (!label) return null;
  const cls =
    label === 'IN DEVELOPMENT' ? 'hs-badge hs-badge--dev' :
    label === 'COMPLETED'      ? 'hs-badge hs-badge--done' :
    label === 'PRIVATE'        ? 'hs-badge hs-badge--private' :
                                 'hs-badge';
  return <span className={cls}>{label}</span>;
}

function ActionButtons({ project }) {
  const hasDemo   = isRealUrl(project.liveUrl);
  const hasCode   = !project.isPrivateRepo && isRealUrl(project.githubUrl);
  const hasRepos  = !project.isPrivateRepo && project.repositories && project.repositories.length > 0;
  const isPrivate = project.isPrivateRepo;

  return (
    <div className="hs-actions">
      {hasDemo && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hs-action-btn hs-action-btn--primary"
        >
          <ExternalLink size={12} />
          {project.demoLabel || 'View Demo'}
        </a>
      )}
      {hasRepos && project.repositories.map((r) => (
        <a
          key={r.label}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hs-action-btn hs-action-btn--ghost"
        >
          <Github size={12} />
          {r.label}
        </a>
      ))}
      {!hasRepos && hasCode && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hs-action-btn hs-action-btn--ghost"
        >
          <Github size={12} />
          Source Code
        </a>
      )}
      {isPrivate && (
        <span className="hs-action-btn hs-action-btn--locked">
          <Lock size={12} />
          Private Source
        </span>
      )}
    </div>
  );
}

function TeamCredits({ team }) {
  const [open, setOpen] = useState(false);
  if (!team || team.length === 0) return null;

  return (
    <div className="hs-team">
      <button
        type="button"
        className="hs-team-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>Team Credits ({team.length})</span>
        {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>
      {open && (
        <ul className="hs-team-list">
          {team.map((m) => (
            <li key={m.name} className="hs-team-member">
              {m.github ? (
                <a href={m.github} target="_blank" rel="noopener noreferrer">
                  {m.name}
                </a>
              ) : (
                <strong>{m.name}</strong>
              )}
              <span className="hs-team-role">{m.role}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const CONTAIN_IMAGES = [
  'genlink-kh-hero.png',
  'garage-live-demo.png',
  'sroksmart-logo.png',
  'good-food-good-mood.png',
  'web-i-chi.png',
  'vibe-drink.png',
  'nexus-animation.png',
  'vibe-black-tea.png'
];

function ProjectCard({ project, index, isActive, shouldReduceMotion }) {
  const { setCursorVariant } = useCursor();
  const isLogo = project.imageMode === 'logo';
  const isBlurred = project.isBlurredPreview;
  const shouldContain =
    !isBlurred &&
    (isLogo || CONTAIN_IMAGES.some((name) => project.image?.includes(name)));

  return (
    <article
      className={`hs-card${isActive ? ' is-active' : ''}`}
      onMouseEnter={() => setCursorVariant('hover')}
      onMouseLeave={() => setCursorVariant('default')}
    >
      <div className="hs-card-grid">
        {/* Left: Preview Image */}
        <motion.div
          className={`hs-image-wrap${isLogo ? ' hs-image-wrap--logo' : ''}${shouldContain ? ' hs-image-wrap--contain' : ''}${isBlurred ? ' hs-image-wrap--blurred' : ''}`}
          animate={
            shouldReduceMotion
              ? { scale: 1 }
              : isActive
              ? { scale: 1 }
              : { scale: 0.975 }
          }
          transition={{ duration: 0.45, ease: EASE }}
        >
          <img
            src={project.image}
            alt={project.title}
            className={`hs-img${shouldContain ? ' hs-img--contain' : ''}${isBlurred ? ' hs-img--blur' : ''}`}
            style={!shouldContain && project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
            loading="lazy"
            draggable={false}
          />
          {isBlurred && (
            <div className="hs-blur-pill" aria-label="Private preview">
              <Lock size={14} />
              <span>Private Preview</span>
            </div>
          )}
        </motion.div>

        {/* Right: Information Panel */}
        <div className="hs-info-panel">
          <div className="hs-card-meta">
            <span className="hs-project-num">PROJECT {pad2(index + 1)}</span>
            <div className="hs-meta-right">
              {project.statusBadge && <StatusBadge label={project.statusBadge} />}
              {project.courseLabel && <span className="hs-course-label">{project.courseLabel}</span>}
              <span className="hs-project-category">{project.category}</span>
            </div>
          </div>

          <motion.div
            className="hs-title-block"
            animate={
              shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : isActive
                ? { opacity: 1, y: 0 }
                : { opacity: 0.55, y: 4 }
            }
            transition={{ duration: 0.4, ease: EASE }}
          >
            <h3 className="hs-project-title">{project.title}</h3>
            {project.subtitle && <p className="hs-project-subtitle">{project.subtitle}</p>}
          </motion.div>

          {project.description && <p className="hs-desc">{project.description}</p>}
          {project.training && <p className="hs-training">{project.training}</p>}
          {project.demoCredit && <p className="hs-demo-credit">{project.demoCredit}</p>}

          {project.technologies && project.technologies.length > 0 && (
            <div className="hs-tags">
              {project.technologies.map((t, ti) => (
                <motion.span
                  key={t}
                  className="hs-tag"
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1, y: 0 }
                      : isActive
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0.5, y: 4 }
                  }
                  transition={{
                    duration: 0.3,
                    delay: isActive && !shouldReduceMotion ? Math.min(ti * 0.03, 0.18) : 0,
                    ease: EASE
                  }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
          )}

          <div className="hs-actions-wrap">
            <ActionButtons project={project} />
            <TeamCredits team={project.team} />
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * HorizontalStorytelling
 * Desktop & Tablet (>= 768px): Sticky horizontal track controlled by vertical scroll.
 * Mobile (< 768px): Touch horizontal swipe gallery with scroll-snap, zero page overflow.
 */
export default function HorizontalStorytelling({ projects, headerSlot, filterSlot }) {
  const scrollContainerRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const count = projects?.length || 0;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
    if (mobileTrackRef.current) {
      mobileTrackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [count]);

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ['start start', 'end end']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.4
  });

  const progressSource = shouldReduceMotion ? scrollYProgress : smoothProgress;

  const maxShiftVw = count > 1 ? (count - 1) * 100 : 0;
  const trackX = useTransform(progressSource, [0, 1], ['0vw', `-${maxShiftVw}vw`]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (isMobile || count <= 1) return;
    const nextIdx = Math.min(count - 1, Math.max(0, Math.round(latest * (count - 1))));
    if (nextIdx !== activeIndex) setActiveIndex(nextIdx);
  });

  const scrollToProject = useCallback(
    (targetIdx) => {
      const clamped = Math.min(count - 1, Math.max(0, targetIdx));
      if (isMobile) {
        const el = mobileTrackRef.current;
        if (!el) return;
        el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
        setActiveIndex(clamped);
        return;
      }
      const container = scrollContainerRef.current;
      if (!container || count <= 1) return;
      const top = container.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
      const targetY = top + (clamped / (count - 1)) * scrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    },
    [count, isMobile]
  );

  const handleMobileScroll = useCallback(() => {
    const el = mobileTrackRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setActiveIndex(Math.min(count - 1, Math.max(0, idx)));
  }, [count]);

  if (!projects || count === 0) {
    return (
      <div className="hs-empty-shell">
        {headerSlot}
        {filterSlot}
        <p className="hs-empty">No projects in this category.</p>
      </div>
    );
  }

  /* Mobile: Touch Swipe Gallery */
  if (isMobile) {
    return (
      <div className="hs-mobile-shell">
        <div className="hs-top-chrome">
          {headerSlot}
          {filterSlot}
        </div>

        <div
          ref={mobileTrackRef}
          className="hs-mobile-track"
          onScroll={handleMobileScroll}
          aria-label="Projects horizontal swipe gallery"
        >
          {projects.map((project, idx) => (
            <div key={project.id} className="hs-mobile-slide">
              <ProjectCard
                project={project}
                index={idx}
                isActive={idx === activeIndex}
                shouldReduceMotion={shouldReduceMotion}
              />
            </div>
          ))}
        </div>

        <div className="hs-controls-bar">
          <span className="hs-counter">
            {pad2(activeIndex + 1)} / {pad2(count)}
          </span>
          <div className="hs-progress-track">
            <div
              className="hs-progress-fill"
              style={{ width: `${((activeIndex + 1) / count) * 100}%` }}
            />
          </div>
          <div className="hs-nav-btns">
            <button
              type="button"
              className="hs-nav-btn"
              onClick={() => scrollToProject(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              className="hs-nav-btn"
              onClick={() => scrollToProject(activeIndex + 1)}
              disabled={activeIndex >= count - 1}
              aria-label="Next project"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* Desktop & Tablet: Sticky Horizontal Storytelling Track */
  const scrollHeightVh = count > 1 ? Math.max(180, count * 68) : 100;

  return (
    <div
      ref={scrollContainerRef}
      className="hs-scroll-container"
      style={{ height: `${scrollHeightVh}vh` }}
    >
      <div className="hs-sticky-viewport">
        <div className="hs-top-chrome">
          {headerSlot}
          {filterSlot}
        </div>

        <div className="hs-stage">
          <motion.div
            className="hs-track"
            style={{
              x: count > 1 ? trackX : '0vw'
            }}
          >
            {projects.map((project, idx) => (
              <div
                key={project.id}
                className="hs-slide"
              >
                <ProjectCard
                  project={project}
                  index={idx}
                  isActive={idx === activeIndex}
                  shouldReduceMotion={shouldReduceMotion}
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Counter + Horizontal Progress Bar + Controls */}
        <div className="hs-controls-bar">
          <span className="hs-counter">
            {pad2(activeIndex + 1)} / {pad2(count)}
          </span>
          <div className="hs-progress-track">
            <motion.div
              className="hs-progress-fill hs-progress-fill--motion"
              style={{
                scaleX: count > 1 ? progressSource : 1,
                transformOrigin: 'left center'
              }}
            />
          </div>
          <div className="hs-nav-btns">
            <button
              type="button"
              className="hs-nav-btn"
              onClick={() => scrollToProject(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              className="hs-nav-btn"
              onClick={() => scrollToProject(activeIndex + 1)}
              disabled={activeIndex >= count - 1}
              aria-label="Next project"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
