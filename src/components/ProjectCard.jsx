import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Github } from './Icons';
import '../styles/sections.css';

/**
 * ProjectCard Component
 * Reusable card with subtle 3D tilt on hover, smooth image scale transitions,
 * staggered technology tags, and monochrome liquid-glass styling.
 */
export default function ProjectCard({ project, index = 0 }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      x: -(y / rect.height) * 8,
      y: (x / rect.width) * 8
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 32, filter: 'blur(6px)' },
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
        staggerChildren: 0.05,
        delayChildren: 0.2
      }
    }
  };

  const tagVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <motion.article
      className="project-card"
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      whileHover={{ y: -6 }}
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
        <h3 className="project-title">{project.title}</h3>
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
            >
              <span>Demo</span>
              <ExternalLink size={14} />
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
