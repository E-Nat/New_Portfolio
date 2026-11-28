import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Layers } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { projectsData, projectCategories } from '../data/projects';
import { useCursor } from '../context/CursorContext';
import '../styles/sections.css';

/**
 * Projects Component (Section 3 — Projects)
 * Full-page slide presentation with category filters and staggered cards.
 */
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  return (
    <section id="projects" className="section full-page-section">
      <div className="container">
        {/* Section Header with smooth entrance */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-tag">
            <Layers size={13} />
            <span>Curated Works</span>
          </div>
          <h2 className="section-title">Featured Projects ↘</h2>
          <p className="section-subtitle">
            A selection of web applications and system solutions engineered for performance, clean UI, and real-world utility.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          className="projects-filter-bar"
          role="tablist"
          aria-label="Project categories"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {projectCategories.map((cat) => (
            <motion.button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid with Framer Motion Stagger */}
        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
        >
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
