import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { Github } from './Icons';
import { useCursor } from '../context/CursorContext';
import '../styles/sections.css';

/**
 * ProjectCard Component
 * Features realistic 3D perspective tilt, custom cursor "VIEW PROJECT" trigger,
 * image scale transitions, and diagonal arrow hover animation.
 */
export default function ProjectCard({ project, index = 0 }) {
  const { setCursorVariant, setCursorText } = useCursor();
  const cardRef = useRef(null);

  // Mouse tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 260 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    setCursorVariant('project');
    setCursorText('VIEW PROJECT');
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setCursorVariant('default');
    setCursorText('');
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const tagContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.15
      }
    }
  };

  const tagVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <motion.article
      ref={cardRef}
      className="project-card"
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000
      }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
    >
      {/* Thumbnail with overlay & category tag */}
      <div className="project-thumbnail-wrapper">
        <motion.img
          src={project.image}
          alt={project.title}
          className="project-thumbnail"
          loading="lazy"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.4 }}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <span className="project-category-tag">{project.category}</span>
      </div>

      {/* Card Content */}
      <div className="project-card-body">
        <motion.h3
          className="project-title"
          whileHover={{ x: 2 }}
          transition={{ duration: 0.2 }}
        >
          {project.title}
        </motion.h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>

        {/* Technologies List with staggered animation */}
        <motion.div
          className="project-tags"
          variants={tagContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
        >
          {project.technologies.map((tech) => (
            <motion.span key={tech} className="tech-tag" variants={tagVariants}>
              {tech}
            </motion.span>
          ))}
        </motion.div>

        {/* Card Footer Action Links */}
        <div className="project-card-footer">
          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-action-link"
            aria-label={`View source code for ${project.title} on GitHub`}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onMouseEnter={() => {
              setCursorVariant('hover');
              setCursorText('');
            }}
            onMouseLeave={() => {
              setCursorVariant('project');
              setCursorText('VIEW PROJECT');
            }}
          >
            <Github size={15} />
            <span>Code</span>
          </motion.a>

          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action-link primary"
              aria-label={`View live demo for ${project.title}`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onMouseEnter={() => {
                setCursorVariant('hover');
                setCursorText('');
              }}
              onMouseLeave={() => {
                setCursorVariant('project');
                setCursorText('VIEW PROJECT');
              }}
            >
              <span>Demo</span>
              <motion.span
                whileHover={{ x: 2, y: -2 }}
                transition={{ duration: 0.2 }}
                style={{ display: 'inline-flex' }}
              >
                <ArrowUpRight size={14} />
              </motion.span>
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
