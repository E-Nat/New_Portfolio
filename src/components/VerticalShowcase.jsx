import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Lock, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import { Github } from './Icons';
import { useCursor } from '../context/CursorContext';
import '../styles/vertical-showcase.css';

/* ─────────────────────────────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────────────────────────────── */
const isRealUrl = (url) => url && !url.includes('example.com');

const pad = (n) => String(n + 1).padStart(2, '0');

/* ─────────────────────────────────────────────────────────────────────────────
   STATUS BADGE
───────────────────────────────────────────────────────────────────────────── */
function StatusBadge({ label }) {
  if (!label) return null;
  const cls =
    label === 'IN DEVELOPMENT' ? 'vs-badge vs-badge--dev' :
    label === 'COMPLETED'      ? 'vs-badge vs-badge--done' :
    label === 'PRIVATE'        ? 'vs-badge vs-badge--private' :
                                 'vs-badge';
  return <span className={cls}>{label}</span>;
}

/* ─────────────────────────────────────────────────────────────────────────────
   ACTION BUTTONS ROW
───────────────────────────────────────────────────────────────────────────── */
function ActionButtons({ project, inOverlay = false }) {
  const cls = inOverlay ? 'vs-action-btn vs-action-btn--overlay' : 'vs-action-btn';
  const hasDemo     = !project.isPrivateRepo && isRealUrl(project.liveUrl);
  const hasCode     = !project.isPrivateRepo && isRealUrl(project.githubUrl);
  const hasRepos    = project.repositories && project.repositories.length > 0;
  const isPrivate   = project.isPrivateRepo;

  return (
    <div className="vs-actions">
      {hasDemo && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cls} vs-action-btn--primary`}
          onClick={(e) => e.stopPropagation()}
        >
          <ExternalLink size={11} />
          {project.demoLabel || 'View Demo'}
        </a>
      )}
      {hasRepos && project.repositories.map((r) => (
        <a
          key={r.label}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cls} vs-action-btn--ghost`}
          onClick={(e) => e.stopPropagation()}
        >
          <Github size={11} />
          {r.label}
        </a>
      ))}
      {!hasRepos && hasCode && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cls} vs-action-btn--ghost`}
          onClick={(e) => e.stopPropagation()}
        >
          <Github size={11} />
          Source Code
        </a>
      )}
      {isPrivate && (
        <span className={`${cls} vs-action-btn--locked`}>
          <Lock size={11} />
          Private Source
        </span>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   PROJECT IMAGE
   Handles: cover · logo-contain · blurred-private · hover overlay
───────────────────────────────────────────────────────────────────────────── */
function ProjectImage({ project }) {
  const isLogo    = project.imageMode === 'logo';
  const isBlurred = project.isBlurredPreview;

  return (
    <div className={`vs-image-wrap${isLogo ? ' vs-image-wrap--logo' : ''}${isBlurred ? ' vs-image-wrap--blurred' : ''}`}>
      {/* Image itself */}
      <img
        src={project.image}
        alt={project.title}
        className={`vs-img${isBlurred ? ' vs-img--blur' : ''}`}
        style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
        loading="lazy"
        draggable={false}
      />

      {/* Private blurred lock pill — always on top */}
      {isBlurred && (
        <div className="vs-blur-pill" aria-label="Private preview">
          <Lock size={14} />
          <span>Private</span>
        </div>
      )}

      {/* Hover dark overlay — desktop only (CSS handles mobile) */}
      {!isBlurred && (
        <div className="vs-image-overlay" aria-hidden="true">
          <div className="vs-overlay-inner">
            {project.description && (
              <p className="vs-overlay-desc">{project.description}</p>
            )}
            <ActionButtons project={project} inOverlay />
          </div>
        </div>
      )}

      {/* Status badge — always visible */}
      {project.statusBadge && (
        <div className="vs-image-badge">
          <StatusBadge label={project.statusBadge} />
        </div>
      )}

      {/* Course label */}
      {project.courseLabel && (
        <div className="vs-image-course-badge">
          <span className="vs-course-label">{project.courseLabel}</span>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   EXPANDABLE TEAM CREDITS
───────────────────────────────────────────────────────────────────────────── */
function TeamCredits({ team }) {
  const [open, setOpen] = useState(false);
  if (!team || team.length === 0) return null;

  return (
    <div className="vs-team">
      <button
        className="vs-team-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>Team Credits</span>
        {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>
      {open && (
        <ul className="vs-team-list">
          {team.map((m) => (
            <li key={m.name} className="vs-team-member">
              {m.github ? (
                <a href={m.github} target="_blank" rel="noopener noreferrer">
                  {m.name}
                </a>
              ) : (
                <strong>{m.name}</strong>
              )}
              <span className="vs-team-role">{m.role}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SINGLE PROJECT SHOWCASE ITEM
───────────────────────────────────────────────────────────────────────────── */
function ProjectItem({ project, displayIndex, shouldReduceMotion }) {
  const { setCursorVariant } = useCursor();

  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.08 },
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  });

  const imageVariants = {
    initial: shouldReduceMotion ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.97, y: 28 },
    whileInView: { opacity: 1, scale: 1, y: 0 },
    viewport: { once: true, amount: 0.06 },
    transition: { duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
  };

  return (
    <motion.article
      className="vs-project"
      {...fadeUp(0)}
      onMouseEnter={() => setCursorVariant('hover')}
      onMouseLeave={() => setCursorVariant('default')}
    >
      {/* ── Top header row: number + category ── */}
      <motion.div className="vs-project-header" {...fadeUp(0.04)}>
        <span className="vs-project-num">PROJECT {pad(displayIndex)}</span>
        <span className="vs-project-category">{project.category}</span>
      </motion.div>

      {/* ── Project title ── */}
      <motion.h3 className="vs-project-title" {...fadeUp(0.1)}>
        {project.title}
      </motion.h3>

      {/* ── Subtitle / role ── */}
      {project.subtitle && (
        <motion.p className="vs-project-subtitle" {...fadeUp(0.14)}>
          {project.subtitle}
        </motion.p>
      )}

      {/* ── Main image ── */}
      <motion.div {...imageVariants}>
        <ProjectImage project={project} />
      </motion.div>

      {/* ── Info row: description + meta + actions ── */}
      <motion.div className="vs-project-info" {...fadeUp(0.22)}>
        {/* Left: description */}
        <div className="vs-info-left">
          {project.description && (
            <p className="vs-desc">{project.description}</p>
          )}
          {project.training && (
            <p className="vs-training">{project.training}</p>
          )}
          {project.demoCredit && (
            <p className="vs-demo-credit">{project.demoCredit}</p>
          )}
        </div>

        {/* Right: tech + actions + team */}
        <div className="vs-info-right">
          {project.technologies && project.technologies.length > 0 && (
            <div className="vs-tags">
              {project.technologies.map((t) => (
                <span key={t} className="vs-tag">{t}</span>
              ))}
            </div>
          )}
          <ActionButtons project={project} />
          <TeamCredits team={project.team} />
        </div>
      </motion.div>

      {/* ── Thin divider ── */}
      <div className="vs-divider" aria-hidden="true" />
    </motion.article>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN EXPORT — VerticalShowcase
───────────────────────────────────────────────────────────────────────────── */
export default function VerticalShowcase({ projects }) {
  const shouldReduceMotion = useReducedMotion();

  if (!projects || projects.length === 0) {
    return (
      <div className="vs-empty">
        <p>No projects in this category.</p>
      </div>
    );
  }

  return (
    <div className="vs-list">
      {projects.map((project, i) => (
        <ProjectItem
          key={project.id}
          project={project}
          displayIndex={i}
          shouldReduceMotion={shouldReduceMotion}
        />
      ))}
    </div>
  );
}
