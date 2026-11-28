import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Sparkles, GraduationCap, Briefcase } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import FolderVisual from './FolderVisual';
import { personalInfo } from '../data/skills';
import '../styles/hero.css';

/**
 * Hero Component (Section 1 — Home)
 * Features word-by-word heading reveal, staggered badge animations,
 * floating glass folder, and smooth CTA button interactions.
 */
export default function Hero() {
  const scrollToProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Splitting heading into words for word-by-word reveal
  const headingWords = personalInfo.headline.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15
      }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="home" className="hero-section full-page-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Personal Introduction */}
          <motion.div
            className="hero-content"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            {/* Small Glass Badge */}
            <motion.div variants={itemVariants} className="hero-badge-wrapper">
              <div className="hero-badge">
                <Sparkles size={14} />
                <span>{personalInfo.roleBadge}</span>
              </div>
            </motion.div>

            {/* Main Heading — Revealed Word by Word */}
            <motion.h1 className="hero-title" aria-label={personalInfo.headline}>
              {headingWords.map((word, idx) => (
                <motion.span
                  key={idx}
                  variants={wordVariants}
                  style={{ display: 'inline-block', marginRight: '0.28em' }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            {/* Subtitle — Fades in Smoothly */}
            <motion.p variants={itemVariants} className="hero-subtitle">
              {personalInfo.subtitle}
            </motion.p>

            {/* Status Badges Group */}
            <motion.div variants={itemVariants} className="hero-status-group">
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

            {/* Interest Statement */}
            <motion.div variants={itemVariants} className="hero-interest">
              <span>Main Focus:</span>
              <span className="hero-interest-accent">{personalInfo.interest}</span>
            </motion.div>

            {/* Action CTA & Socials */}
            <motion.div variants={itemVariants} className="hero-actions">
              {/* Primary button: "View My Work →" */}
              <motion.a
                href="#projects"
                onClick={scrollToProjects}
                className="btn btn-primary hero-btn"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <span>View My Work</span>
                <ArrowRight size={17} />
              </motion.a>

              {/* Social Links */}
              <div className="hero-socials" aria-label="Social Profiles">
                <motion.a
                  href={personalInfo.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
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
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Linkedin size={18} />
                </motion.a>

                <motion.a
                  href={`mailto:${personalInfo.socialLinks.email}`}
                  className="social-icon-btn"
                  aria-label="Email Me"
                  title="Send Email"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Mail size={18} />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Liquid Glass Portfolio Folder */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.92, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <FolderVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
