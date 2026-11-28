import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring
} from 'motion/react';
import { Database, LayoutGrid, Smartphone, Terminal } from 'lucide-react';
import { TechIcon } from './TechIcons';
import { skillsPathway } from '../data/skills';
import { useCursor } from '../context/CursorContext';

const CENTER_ICONS = {
  layout: LayoutGrid,
  smartphone: Smartphone,
  database: Database,
  terminal: Terminal
};

/**
 * Compute balanced orbital angles around left & right arcs,
 * leaving clean entry/exit clearance at top (-90 deg) and bottom (+90 deg)
 * so the curved SVG connector never collides with orbital icons.
 */
function getOrbitalAngles(count) {
  if (count === 1) return [0];
  if (count === 2) return [180, 0];

  const rightCount = Math.ceil(count / 2);
  const leftCount = count - rightCount;
  const angles = [];

  const spreadArc = (n, startDeg, endDeg) => {
    if (n === 1) return [(startDeg + endDeg) / 2];
    const step = (endDeg - startDeg) / (n - 1);
    return Array.from({ length: n }, (_, i) => startDeg + i * step);
  };

  // Right arc (-56 deg to +56 deg) and Left arc (124 deg to 236 deg)
  angles.push(...spreadArc(rightCount, -56, 56));
  angles.push(...spreadArc(leftCount, 124, 236));
  return angles;
}

/**
 * OrbitalNode
 * Prominent monochrome Liquid Glass circular node with surrounding orbiting
 * technology brand icons and sequential entrance animations.
 */
function OrbitalNode({ stage, nodeRef, isCompactMobile, shouldReduceMotion }) {
  const { setCursorVariant } = useCursor();
  const CenterIcon = CENTER_ICONS[stage.centerIcon] || LayoutGrid;

  const visibleTechs = isCompactMobile
    ? stage.technologies.slice(0, 6)
    : stage.technologies;

  const angles = getOrbitalAngles(visibleTechs.length);
  const orbitRadiusPct = isCompactMobile ? 41 : 40; // % of orbital assembly box

  return (
    <motion.div
      className="pathway-orbital-box"
      initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.86 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Subtle Concentric Orbital Hairline Ring */}
      <div className="pathway-orbit-ring" aria-hidden="true" />

      {/* Central Circular Monochrome Liquid Glass Node */}
      <div ref={nodeRef} className="pathway-node-circle">
        <div className="pathway-node-inner-glow" aria-hidden="true" />
        <CenterIcon size={isCompactMobile ? 22 : 28} strokeWidth={1.6} className="pathway-node-icon" />
      </div>

      {/* Gentle Breathing/Swaying Orbital Wrapper (zero excessive spinning) */}
      <motion.div
        className="pathway-orbit-rotator"
        animate={
          shouldReduceMotion
            ? undefined
            : { rotate: [-4, 4, -4] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : {
                duration: 8.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }
        }
      >
        {visibleTechs.map((tech, idx) => {
          const deg = angles[idx];
          const rad = (deg * Math.PI) / 180;
          const xPct = 50 + Math.cos(rad) * orbitRadiusPct;
          const yPct = 50 + Math.sin(rad) * orbitRadiusPct;

          return (
            <motion.div
              key={tech.name}
              className="pathway-orbit-anchor"
              style={{
                left: `${xPct.toFixed(2)}%`,
                top: `${yPct.toFixed(2)}%`
              }}
              initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: 0.16 + idx * 0.045,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              {/* Counter-rotate so logos stay crisp and upright */}
              <motion.div
                className="pathway-orbit-upright"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { rotate: [4, -4, 4] }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: 8.5,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }
                }
              >
                <motion.button
                  type="button"
                  className="pathway-tech-orb"
                  title={tech.name}
                  aria-label={tech.name}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.22 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  <TechIcon
                    name={tech.icon || tech.name}
                    size={isCompactMobile ? 13 : 16}
                    className="pathway-tech-svg"
                  />
                  <span className="pathway-orb-tooltip" role="tooltip">
                    {tech.name}
                  </span>
                </motion.button>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}

/**
 * SkillsSection Component (Section 03 — Animated Technology Pathway)
 * Continuous curved SVG pathway connecting four alternating circular
 * category nodes with orbiting monochrome brand icons.
 */
export default function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const nodeRefs = useRef([]);
  const [svgGeometry, setSvgGeometry] = useState({
    width: 1000,
    height: 900,
    paths: [],
    anchors: []
  });
  const [isCompactMobile, setIsCompactMobile] = useState(false);

  // Detect compact mobile breakpoint for orbital icon reduction
  useEffect(() => {
    const check = () => setIsCompactMobile(window.innerWidth <= 680);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Measure live DOM positions of circular nodes to trace smooth S-curves without crossing text/icons
  useLayoutEffect(() => {
    const computePaths = () => {
      const container = timelineRef.current;
      if (!container) return;
      const cRect = container.getBoundingClientRect();
      if (cRect.width === 0 || cRect.height === 0) return;

      const circles = nodeRefs.current
        .map((el) => {
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return {
            cx: r.left - cRect.left + r.width / 2,
            cy: r.top - cRect.top + r.height / 2,
            radius: r.width / 2
          };
        })
        .filter(Boolean);

      if (circles.length < 2) return;

      const paths = [];
      const anchors = [];

      for (let i = 0; i < circles.length - 1; i++) {
        const a = circles[i];
        const b = circles[i + 1];
        // Attach slightly outside circle rim (orbital ring clearance) or directly at circle rim
        const gapOffset = 4;
        const startX = a.cx;
        const startY = a.cy + a.radius + gapOffset;
        const endX = b.cx;
        const endY = b.cy - b.radius - gapOffset;
        const midY = (startY + endY) / 2;

        paths.push(`M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${startX.toFixed(1)} ${midY.toFixed(1)}, ${endX.toFixed(1)} ${midY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`);
        anchors.push({ x: startX, y: startY }, { x: endX, y: endY });
      }

      setSvgGeometry({
        width: Math.round(cRect.width),
        height: Math.round(cRect.height),
        paths,
        anchors
      });
    };

    computePaths();
    const ro = new ResizeObserver(computePaths);
    if (timelineRef.current) ro.observe(timelineRef.current);
    window.addEventListener('resize', computePaths);
    const raf = requestAnimationFrame(computePaths);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computePaths);
      cancelAnimationFrame(raf);
    };
  }, [isCompactMobile]);

  // Progressive SVG path drawing synchronized with scroll
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 68%']
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001
  });

  const combinedPath = svgGeometry.paths.join(' ');

  return (
    <div className="skills-pathway-wrapper">
      {/* Main Section Heading */}
      <motion.div
        className="pathway-header"
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="pathway-kicker">{skillsPathway.tag}</span>
        <h2 className="pathway-heading">
          <span>{skillsPathway.title}</span>
          <motion.span
            className="pathway-arrow"
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { x: [0, 3, 0], y: [0, 3, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            {skillsPathway.arrow}
          </motion.span>
        </h2>
        <p className="pathway-subtitle">{skillsPathway.subtitle}</p>
      </motion.div>

      {/* Continuous Curved SVG Pathway Stage */}
      <div ref={timelineRef} className="pathway-timeline">
        {/* Background Dynamic SVG Curved Connector */}
        {svgGeometry.paths.length > 0 && (
          <svg
            className="pathway-svg-layer"
            width={svgGeometry.width}
            height={svgGeometry.height}
            viewBox={`0 0 ${svgGeometry.width} ${svgGeometry.height}`}
            fill="none"
            aria-hidden="true"
          >
            {/* Subtle dashed guide trace */}
            <path
              d={combinedPath}
              className="pathway-stroke-guide"
              strokeWidth="1.25"
              strokeDasharray="4 6"
            />

            {/* Progressive Scroll-Drawn Solid Connector */}
            <motion.path
              d={combinedPath}
              className="pathway-stroke-active"
              strokeWidth="1.6"
              strokeLinecap="round"
              style={
                shouldReduceMotion
                  ? { pathLength: 1 }
                  : { pathLength: smoothProgress }
              }
            />

            {/* Small Terminal Dots at Node Rim Attachments */}
            {svgGeometry.anchors.map((pt, i) => (
              <circle
                key={i}
                cx={pt.x}
                cy={pt.y}
                r="3"
                className="pathway-anchor-dot"
              />
            ))}
          </svg>
        )}

        {/* Four Alternating Technology Category Nodes */}
        <div className="pathway-stages-list">
          {skillsPathway.stages.map((stage, idx) => {
            const isLeft = stage.side === 'left';
            const slideFromX = shouldReduceMotion ? 0 : isLeft ? 28 : -28;

            return (
              <div
                key={stage.id}
                className={`pathway-stage-row ${isLeft ? 'stage-left' : 'stage-right'}`}
              >
                {/* Circular Node Column */}
                <div className="pathway-node-col">
                  <OrbitalNode
                    stage={stage}
                    nodeRef={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    isCompactMobile={isCompactMobile}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                </div>

                {/* Editorial Text Column Beside Circular Node */}
                <motion.div
                  className="pathway-text-col"
                  initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: slideFromX }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="pathway-stage-meta">
                    <span className="pathway-stage-num">{stage.number}</span>
                    <span className="pathway-stage-sep" aria-hidden="true">—</span>
                    <h3 className="pathway-stage-title">{stage.title}</h3>
                  </div>

                  <p className="pathway-stage-summary">{stage.summary}</p>

                  <p className="pathway-tech-list">
                    {stage.technologies.map((t) => t.name).join(' · ')}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
