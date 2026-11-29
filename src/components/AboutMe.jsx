import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GraduationCap, Briefcase, Terminal, Compass, User } from 'lucide-react';
import { aboutMeData } from '../data/aboutMe';
import { useCursor } from '../context/CursorContext';
import '../styles/about-me.css';

const ICONS = {
  graduation: GraduationCap,
  briefcase: Briefcase,
  terminal: Terminal,
  compass: Compass,
};

/* ─────────────────────────────────────────────────────────────────────────────
   SVG DECORATIVE CONNECTOR LINES
   Four bezier curves linking the circles in an organic asymmetric pattern.
   viewBox is 100×100 so percentages map directly to x/y coords.
   Circle centres (approx % within the nodes-grid):
     C1 (education)   ≈ (22, 22)
     C2 (experience)  ≈ (78, 32)
     C3 (training)    ≈ (22, 72)
     C4 (interests)   ≈ (78, 82)
───────────────────────────────────────────────────────────────────────────── */
function ConnectorLines({ shouldReduceMotion }) {
  const pathProps = (delay) => ({
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, amount: 0.1 },
    transition: shouldReduceMotion
      ? { duration: 0 }
      : { pathLength: { duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 0.3, delay } },
  });

  return (
    <svg
      className="am-connector-svg"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Entry arc from left panel edge into C1 */}
      <motion.path
        d="M 0 48 C 8 40, 14 28, 22 22"
        className="am-connector-path"
        {...pathProps(0.4)}
      />
      {/* C1 → C2  (top horizontal arc) */}
      <motion.path
        d="M 22 22 C 42 18, 58 28, 78 32"
        className="am-connector-path"
        {...pathProps(0.6)}
      />
      {/* C1 → C3  (left vertical arc) */}
      <motion.path
        d="M 22 22 C 18 42, 18 54, 22 72"
        className="am-connector-path"
        {...pathProps(0.75)}
      />
      {/* C2 → C4  (right vertical arc) */}
      <motion.path
        d="M 78 32 C 82 50, 82 62, 78 82"
        className="am-connector-path"
        {...pathProps(0.9)}
      />
      {/* C3 → C4  (bottom horizontal arc) */}
      <motion.path
        d="M 22 72 C 42 76, 58 78, 78 82"
        className="am-connector-path"
        {...pathProps(1.05)}
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   NODE CONTENT — type-specific inner content below the circle
───────────────────────────────────────────────────────────────────────────── */
function NodeContent({ node }) {
  switch (node.type) {
    case 'list':
      return (
        <>
          <p className="am-node-org">{node.org}</p>
          <span className="am-node-meta">{node.meta}</span>
          <ul className="am-node-list">
            {node.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      );
    case 'experience':
      return (
        <>
          <p className="am-node-org">{node.org}</p>
          <p className="am-node-desc">{node.desc}</p>
          <ul className="am-node-list">
            {node.items.slice(0, 4).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      );
    case 'courses':
      return (
        <div className="am-node-courses">
          {node.courses.map((c) => (
            <div key={c.title} className="am-node-course-item">
              <span className="am-node-course-title">{c.title}</span>
              <span className="am-node-course-meta">{c.meta}</span>
            </div>
          ))}
        </div>
      );
    case 'tags':
      return (
        <>
          <div className="am-node-tags">
            {node.tags.map((t) => (
              <span key={t} className="am-node-tag">{t}</span>
            ))}
          </div>
        </>
      );
    default:
      return null;
  }
}

/* ─────────────────────────────────────────────────────────────────────────────
   CIRCLE NODE
   The large circular element + info block below it.
   On desktop: staggered vertically via CSS nth-child.
   On mobile: row layout (circle left, info right).
───────────────────────────────────────────────────────────────────────────── */
function CircleNode({ node, index, shouldReduceMotion }) {
  const [hovered, setHovered] = useState(false);
  const { setCursorVariant } = useCursor();
  const Icon = ICONS[node.icon] || Compass;

  const nodeVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        delay: shouldReduceMotion ? 0 : 0.28 + index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const ringVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : {
            pathLength: { duration: 1.1, delay: 0.3 + index * 0.14, ease: [0.16, 1, 0.3, 1] },
            opacity: { duration: 0.2, delay: 0.3 + index * 0.14 },
          },
    },
  };

  return (
    <motion.div
      className={`am-node am-node--${node.id}`}
      variants={nodeVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {/* ── The Circle ── */}
      <motion.div
        className="am-circle-wrap"
        animate={hovered ? { scale: shouldReduceMotion ? 1 : 1.06 } : { scale: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onHoverStart={() => { setHovered(true); setCursorVariant('hover'); }}
        onHoverEnd={() => { setHovered(false); setCursorVariant('default'); }}
      >
        {/* Animated SVG ring (draw-on effect) */}
        <svg
          className="am-ring-svg"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <motion.circle
            cx="50"
            cy="50"
            r="47"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            className="am-ring-circle"
            variants={ringVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          />
        </svg>

        {/* Glow ring behind (CSS, always visible) */}
        <div className="am-circle-glow" aria-hidden="true" />

        {/* Number label */}
        <span className="am-circle-num" aria-hidden="true">{node.num}</span>

        {/* Icon — floats subtly */}
        <motion.div
          className="am-circle-icon"
          animate={
            shouldReduceMotion
              ? {}
              : hovered
              ? { y: -4, scale: 1.1 }
              : { y: [0, -4, 0] }
          }
          transition={
            hovered
              ? { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
              : { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.6 }
          }
          aria-hidden="true"
        >
          <Icon size={22} strokeWidth={1.6} />
        </motion.div>
      </motion.div>

      {/* ── Info Panel ── */}
      <div className="am-node-info">
        <span className="am-node-label-kicker">{node.label}</span>
        {node.title && <h3 className="am-node-title">{node.title}</h3>}
        {!node.title && node.courses && (
          <h3 className="am-node-title">{node.courses[0].title}</h3>
        )}
        <NodeContent node={node} />
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN EXPORT — AboutMe
───────────────────────────────────────────────────────────────────────────── */
export default function AboutMe() {
  const shouldReduceMotion = useReducedMotion();
  const { data } = { data: aboutMeData };

  const introVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const tagVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
  };

  /* Character-by-character heading reveal */
  const headingWords = aboutMeData.heading.split(' ');

  const headingContainerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.025, delayChildren: 0.1 },
    },
  };

  const charVariants = {
    hidden: { y: shouldReduceMotion ? 0 : '110%', opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="about" className="am-section full-page-section">
      {/* Background grid */}
      <div className="am-bg-grid" aria-hidden="true" />

      <div className="am-container">
        {/* ══════════════════════════════
            LEFT — Introduction Panel
        ══════════════════════════════ */}
        <div className="am-intro-panel">
          {/* Section tag */}
          <motion.div
            className="am-tag"
            variants={tagVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <User size={12} strokeWidth={2} aria-hidden="true" />
            <span>{aboutMeData.sectionTag}</span>
          </motion.div>

          {/* Main heading — character reveal */}
          <motion.h2
            className="am-heading"
            variants={headingContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            aria-label={aboutMeData.heading}
          >
            {headingWords.map((word, wi) => (
              <span key={wi} className="am-heading-word">
                {word.split('').map((ch, ci) => (
                  <span key={ci} className="am-char-mask">
                    <motion.span variants={charVariants} className="am-char-span">
                      {ch}
                    </motion.span>
                  </span>
                ))}
                {wi < headingWords.length - 1 && (
                  <span className="am-heading-space">&nbsp;</span>
                )}
              </span>
            ))}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="am-subtitle"
            variants={introVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          >
            {aboutMeData.subtitle}
          </motion.p>

          {/* Intro paragraphs */}
          <motion.div
            className="am-intro-body"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {aboutMeData.intro.map((p, i) => (
              <p key={i} className={`am-intro-p${i === 0 ? ' am-intro-p--lead' : ''}`}>
                {p}
              </p>
            ))}
          </motion.div>

          {/* Decorative vertical rule */}
          <motion.div
            className="am-intro-rule"
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          />
        </div>

        {/* ══════════════════════════════
            RIGHT — Connected Circles
        ══════════════════════════════ */}
        <div className="am-circles-area">
          {/* SVG curved connector lines */}
          <ConnectorLines shouldReduceMotion={shouldReduceMotion} />

          {/* Circle nodes grid */}
          <div className="am-nodes-grid">
            {aboutMeData.nodes.map((node, i) => (
              <CircleNode
                key={node.id}
                node={node}
                index={i}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
