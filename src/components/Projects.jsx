import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import HorizontalStorytelling from './HorizontalStorytelling';
import { projectsData, projectCategories } from '../data/projects';
import { useCursor } from '../context/CursorContext';
import '../styles/warp-carousel.css';

/**
 * Projects Component (Section 04 — Featured Projects)
 * Horizontal scroll storytelling controlled by vertical mouse-wheel scrolling.
 */
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { setCursorVariant } = useCursor();
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => (p.filterCategory || p.category) === activeCategory);

  const headerSlot = (
    <motion.div
      className="section-header warp-section-header"
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <h2 className="section-title">Featured Projects ↘</h2>
    </motion.div>
  );

  const filterSlot = (
    <div className="warp-filter-bar" role="tablist" aria-label="Project categories">
      {projectCategories.map((cat) => (
        <motion.button
          key={cat}
          type="button"
          role="tab"
          aria-selected={activeCategory === cat}
          className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
          onClick={() => setActiveCategory(cat)}
          whileHover={shouldReduceMotion ? undefined : { y: -1 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
          onMouseEnter={() => setCursorVariant('hover')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          {cat}
        </motion.button>
      ))}
    </div>
  );

  return (
    <section id="projects" className="warp-projects-section hs-section full-page-section">
      <HorizontalStorytelling
        key={activeCategory}
        projects={filteredProjects}
        headerSlot={headerSlot}
        filterSlot={filterSlot}
      />
    </section>
  );
}
