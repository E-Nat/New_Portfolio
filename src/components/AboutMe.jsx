import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Briefcase, Compass, GraduationCap, Terminal, User } from 'lucide-react';
import { aboutMeData } from '../data/aboutMe';
import { useCursor } from '../context/CursorContext';
import '../styles/about-me.css';

const CARD_ICONS = {
  graduation: GraduationCap,
  briefcase: Briefcase,
  terminal: Terminal,
  compass: Compass
};

/**
 * EditorialInfoCard
 * Monochrome frosted-glass card with subtle 3D pointer tilt,
 * moving glass sheen reflection, and smooth icon hover transition.
 */
function EditorialInfoCard({ card, index, variants }) {
  const { setCursorVariant } = useCursor();
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 240 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ['15%', '85%']);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ['15%', '85%']);

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseEnter = () => {
    setCursorVariant('hover');
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setCursorVariant('default');
  };

  const IconComponent = CARD_ICONS[card.icon] || Compass;

  return (
    <motion.article
      ref={cardRef}
      className="about-info-card"
      variants={variants}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900
      }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={`${card.category}: ${card.title || ''}`}
    >
      {/* Soft Moving Monochrome Glass Reflection */}
      <motion.div
        className="about-card-sheen"
        style={{
          background: useTransform(
            [sheenX, sheenY],
            ([x, y]) =>
              `radial-gradient(circle 180px at ${x} ${y}, var(--about-card-sheen) 0%, transparent 75%)`
          )
        }}
        aria-hidden="true"
      />

      {/* Card Header Row */}
      <div className="about-card-header">
        <div className="about-card-meta">
          <span className="about-card-index">{card.number}</span>
          <span className="about-card-sep" aria-hidden="true">/</span>
          <span className="about-card-label">{card.category}</span>
        </div>

        <div className="about-card-icon" aria-hidden="true">
          <IconComponent size={16} strokeWidth={1.8} />
        </div>
      </div>

      {/* Card Content */}
      <div className="about-card-body">
        {card.type === 'primary' && (
          <>
            <h3 className="about-card-title">{card.title}</h3>
            <p className="about-card-subtitle">{card.subtitle}</p>
          </>
        )}

        {card.type === 'list' && (
          <ul className="about-card-list">
            {card.entries.map((entry) => (
              <li key={entry.title} className="about-card-list-item">
                <span className="about-card-list-title">{entry.title}</span>
                <span className="about-card-list-meta">{entry.meta}</span>
              </li>
            ))}
          </ul>
        )}

        {card.type === 'tags' && (
          <div className="about-card-tags">
            {card.items.map((item) => (
              <span key={item} className="about-interest-pill">
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

/**
 * AboutMe Component (Section 02)
 * Compact editorial introduction paired with a balanced 2x2 monochrome
 * Liquid Glass information-card grid.
 */
export default function AboutMe() {
  const headingContainerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.028,
        delayChildren: 0.08
      }
    }
  };

  const charVariants = {
    hidden: { y: '110%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.09,
        delayChildren: 0.22
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const titleWords = aboutMeData.heading.split(' ');

  return (
    <section id="about" className="about-me-section full-page-section">
      {/* Background Architectural Subtle Grid Accent */}
      <div className="about-grid-bg" aria-hidden="true" />

      <div className="container about-editorial-container">
        {/* Top Editorial Introduction */}
        <div className="about-intro-header">
          <motion.div
            className="about-tag-badge"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <User size={13} />
            <span>{aboutMeData.sectionTag}</span>
          </motion.div>

          <motion.h2
            className="about-main-heading"
            variants={headingContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            aria-label={aboutMeData.heading}
          >
            {titleWords.map((word, wIdx) => (
              <span key={wIdx} className="about-title-word">
                {word.split('').map((char, cIdx) => (
                  <span key={cIdx} className="about-char-mask">
                    <motion.span
                      variants={charVariants}
                      className="about-char-span"
                    >
                      {char}
                    </motion.span>
                  </span>
                ))}
                {wIdx < titleWords.length - 1 && (
                  <span className="about-title-space">&nbsp;</span>
                )}
              </span>
            ))}
          </motion.h2>

          <motion.div
            className="about-intro-copy"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="about-intro-lead">{aboutMeData.intro[0]}</p>
            <p className="about-intro-sub">{aboutMeData.intro[1]}</p>
          </motion.div>
        </div>

        {/* Balanced Two-Column Editorial Information Cards */}
        <motion.div
          className="about-cards-grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {aboutMeData.cards.map((card, idx) => (
            <EditorialInfoCard
              key={card.id}
              card={card}
              index={idx}
              variants={cardVariants}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
