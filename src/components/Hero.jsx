import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Mail, Sparkles, GraduationCap, Briefcase } from 'lucide-react';
import { Github, Linkedin, Telegram } from './Icons';
import FolderVisual from './FolderVisual';
import { personalInfo } from '../data/skills';
import { useCursor } from '../context/CursorContext';
import '../styles/hero.css';

/**
 * Hero Component (Section 1 — Home)
 * Cinematic letter-by-letter masked heading entrance,
 * mouse-tracking parallax, expanding button fill, and sliding arrow swap.
 */
export default function Hero() {
  const { setCursorVariant } = useCursor();
  const heroRef = useRef(null);

  // Mouse tracking parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 32, stiffness: 220 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const contentParallaxX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const contentParallaxY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e) => {
    // Only apply on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Letter-by-letter animation variants
  const headingText = personalInfo.headline; // "Hi, I'm E-Nat."
  const words = headingText.split(' ');

  const letterVariants = {
    hidden: { y: '120%', opacity: 0 },
    visible: (i) => ({
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.55,
        delay: 0.15 + i * 0.035,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  };

  const fadeInVariant = (delay = 0) => ({
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  });

  let globalCharIndex = 0;

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero-section full-page-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Personal Introduction with Parallax */}
          <motion.div
            className="hero-content"
            style={{ x: contentParallaxX, y: contentParallaxY }}
            initial="hidden"
            animate="visible"
          >
            {/* 1. Small Glass Badge */}
            <motion.div
              variants={fadeInVariant(0.05)}
              className="hero-badge-wrapper"
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <div className="hero-badge">
                <Sparkles size={14} />
                <span>{personalInfo.roleBadge}</span>
              </div>
            </motion.div>

            {/* 2. Main Heading: Letter-by-Letter Masked Reveal */}
            <h1 className="hero-title" aria-label={headingText}>
              {words.map((word, wIdx) => (
                <span
                  key={wIdx}
                  style={{ display: 'inline-block', whiteSpace: 'nowrap', marginRight: '0.25em' }}
                >
                  {Array.from(word).map((char) => {
                    const charIdx = globalCharIndex++;
                    return (
                      <span
                        key={charIdx}
                        className="letter-mask"
                        style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top' }}
                      >
                        <motion.span
                          custom={charIdx}
                          variants={letterVariants}
                          style={{ display: 'inline-block' }}
                        >
                          {char}
                        </motion.span>
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>

            {/* 3. Subtitle: Reveals after heading */}
            <motion.p variants={fadeInVariant(0.4)} className="hero-subtitle">
              {personalInfo.subtitle}
            </motion.p>

            {/* 4. Status Badges Group */}
            <motion.div variants={fadeInVariant(0.5)} className="hero-status-group">
              <div className="hero-status-pill">
                <GraduationCap size={15} />
                <span>{personalInfo.statusBadges[0]}</span>
              </div>
              <div className="hero-status-pill">
                <Briefcase size={15} />
                <span className="status-dot" style={{ margin: '0 2px' }} />
                <span>{personalInfo.statusBadges[1]}</span>
              </div>
            </motion.div>

            {/* 5. Interest Statement */}
            <motion.div variants={fadeInVariant(0.6)} className="hero-interest">
              <span>Main Focus:</span>
              <span className="hero-interest-accent">{personalInfo.interest}</span>
            </motion.div>

            {/* 6 & 7. Action CTA & Socials Area */}
            <motion.div variants={fadeInVariant(0.7)} className="hero-actions">
              {/* Primary button: Expanding fill with sliding arrow swap */}
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="btn btn-primary hero-btn hero-btn-animated"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <span className="btn-text">View My Work</span>
                <span className="btn-arrow-wrapper" aria-hidden="true">
                  <ArrowRight size={17} className="btn-arrow-1" />
                  <ArrowRight size={17} className="btn-arrow-2" />
                </span>
              </a>

              {/* Social Links */}
              <div className="hero-socials" aria-label="Social Profiles">
                <motion.a
                  href={personalInfo.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  <Github size={18} />
                </motion.a>

                <motion.a
                  href={personalInfo.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  <Linkedin size={18} />
                </motion.a>

                <motion.a
                  href={personalInfo.socialLinks.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label={`Telegram: ${personalInfo.socialLinks.telegramHandle}`}
                  title={`Telegram: ${personalInfo.socialLinks.telegramHandle}`}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  <Telegram size={18} />
                </motion.a>

                <motion.a
                  href={`mailto:${personalInfo.socialLinks.email}`}
                  className="social-icon-btn"
                  aria-label="Email Me"
                  title="Send Email"
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  <Mail size={18} />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* 8. Right Column: 3D Hand-Held Portfolio Folder */}
          <div className="hero-visual">
            <FolderVisual scrollTargetRef={heroRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
