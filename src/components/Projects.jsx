import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Layers } from 'lucide-react';
import WarpCarousel from './WarpCarousel';
import { projectsData, projectCategories } from '../data/projects';
import { useCursor } from '../context/CursorContext';
import '../styles/warp-carousel.css';

/**
 * Projects Component (Section 04 — Featured Projects)
 * Centered showcase with Liquid Glass category filters and responsive
 * 3D carousel (desktop) / single-card showcase (tablet & mobile).
 */
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { setCursorVariant } = useCursor();
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => (p.filterCategory || p.category) === activeCategory);

  return (
    <section id="projects" className="warp-projects-section full-page-section">
      <div className="warp-projects-container">
        {/* Section Header with safe clearance below floating navbar */}
        <motion.div
          className="section-header warp-section-header"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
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

        {/* Liquid Glass Category Filter Tabs */}
        <motion.div
          className="warp-filter-bar"
          role="tablist"
          aria-label="Project categories"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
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
        </motion.div>

        {/* Responsive Project Showcase */}
        <WarpCarousel key={activeCategory} projects={filteredProjects} />
      </div>
    </section>
  );
}
