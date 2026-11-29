import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Lock, ChevronDown, ChevronUp } from 'lucide-react';
import { Github } from './Icons';
import { useCursor } from '../context/CursorContext';
import '../styles/vertical-showcase.css';

/* ─────────────────────────────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────────────────────────────── */
const isRealUrl = (url) => Boolean(url && !url.includes('example.com'));
const pad = (n) => String(n + 1).padStart(2, '0');
const EASE = [0.16, 1, 0.3, 1];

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
  const hasDemo   = isRealUrl(project.liveUrl);
  const hasCode   = !project.isPrivateRepo && isRealUrl(project.githubUrl);
  const hasRepos  = !project.isPrivateRepo && project.repositories && project.repositories.length > 0;
  const isPrivate = project.isPrivateRepo;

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
          className={`${cls} vs-action-btn--ghost`}
          onClick={(e) => e.stopPropagation()}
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
          className={`${cls} vs-action-btn--ghost`}
          onClick={(e) => e.stopPropagation()}
        >
          <Github size={12} />
          Source Code
        </a>
      )}
      {isPrivate && (
        <span className={`${cls} vs-action-btn--locked`}>
          <Lock size={12} />
          Private Source
        </span>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   PROJECT IMAGE
   Handles: cover · logo-contain · blurred-private · subtle hover overlay
───────────────────────────────────────────────────────────────────────────── */
function ProjectImage({ project }) {
  const isLogo    = project.imageMode === 'logo';
  const isBlurred = project.isBlurredPreview;

  return (
    <div className={`vs-image-wrap${isLogo ? ' vs-image-wrap--logo' : ''}${isBlurred ? ' vs-image-wrap--blurred' : ''}`}>
      <img
        src={project.image}
        alt={project.title}
        className={`vs-img${isBlurred ? ' vs-img--blur' : ''}`}
        style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
        loading="lazy"
        draggable={false}
      />

      {isBlurred && (
        <div className="vs-blur-pill" aria-label="Private preview">
          <Lock size={14} />
          <span>Private Preview</span>
        </div>
      )}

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

      {project.statusBadge && (
        <div className="vs-image-badge">
          <StatusBadge label={project.statusBadge} />
        </div>
      )}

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
        type="button"
        className="vs-team-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>Team Credits ({team.length})</span>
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
   Independent left-to-right staggered scroll reveal per project.
───────────────────────────────────────────────────────────────────────────── */
function ProjectItem({ project, displayIndex, shouldReduceMotion }) {
  const { setCursorVariant } = useCursor();
  const vp = { once: true, amount: 0.12 };

  const tagsContainerVariants = {
    hidden: {},
    visible: {
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { staggerChildren: 0.04, delayChildren: 0.32 }
    }
  };

  const tagItemVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.35, ease: EASE }
    }
  };

  return (
    <article
      className="vs-project"
      onMouseEnter={() => setCursorVariant('hover')}
      onMouseLeave={() => setCursorVariant('default')}
    >
      <motion.div
        className="vs-project-inner"
        initial="hidden"
        whileInView="visible"
        viewport={vp}
      >
        {/* 1. Project number fades in + category label */}
        <motion.div
          className="vs-project-header"
          variants={{
            hidden: { opacity: shouldReduceMotion ? 1 : 0 },
            visible: { opacity: 1, transition: { duration: 0.4, ease: EASE } }
          }}
        >
          <span className="vs-project-num">PROJECT {pad(displayIndex)}</span>
          <span className="vs-project-category">{project.category}</span>
        </motion.div>

        {/* 2. Project title & role slide in from -35px */}
        <motion.div
          className="vs-title-block"
          variants={{
            hidden: shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -35 },
            visible: {
              opacity: 1,
              x: 0,
              transition: { duration: 0.5, delay: 0.06, ease: EASE }
            }
          }}
        >
          <h3 className="vs-project-title">{project.title}</h3>
          {project.subtitle && (
            <p className="vs-project-subtitle">{project.subtitle}</p>
          )}
        </motion.div>

        {/* 3. Preview image slides in from -35px with subtle scale */}
        <motion.div
          variants={{
            hidden: shouldReduceMotion
              ? { opacity: 1, x: 0, scale: 1 }
              : { opacity: 0, x: -35, scale: 0.97 },
            visible: {
              opacity: 1,
              x: 0,
              scale: 1,
              transition: { duration: 0.58, delay: 0.14, ease: EASE }
            }
          }}
        >
          <ProjectImage project={project} />
        </motion.div>

        {/* 4. Info row: Description fades in, Tags stagger, Action buttons appear last */}
        <div className="vs-project-info">
          <motion.div
            className="vs-info-left"
            variants={{
              hidden: shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.48, delay: 0.22, ease: EASE }
              }
            }}
          >
            {project.description && (
              <p className="vs-desc">{project.description}</p>
            )}
            {project.training && (
              <p className="vs-training">{project.training}</p>
            )}
            {project.demoCredit && (
              <p className="vs-demo-credit">{project.demoCredit}</p>
            )}
          </motion.div>

          <div className="vs-info-right">
            {project.technologies && project.technologies.length > 0 && (
              <motion.div className="vs-tags" variants={tagsContainerVariants}>
                {project.technologies.map((t) => (
                  <motion.span key={t} className="vs-tag" variants={tagItemVariants}>
                    {t}
                  </motion.span>
                ))}
              </motion.div>
            )}

            <motion.div
              className="vs-actions-wrap"
              variants={{
                hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.42, delay: 0.4, ease: EASE }
                }
              }}
            >
              <ActionButtons project={project} />
              <TeamCredits team={project.team} />
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="vs-divider" aria-hidden="true" />
    </article>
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
