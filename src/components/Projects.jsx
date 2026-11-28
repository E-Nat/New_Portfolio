import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Layers } from 'lucide-react';
import WarpCarousel from './WarpCarousel';
import { projectsData, projectCategories } from '../data/projects';
import { useCursor } from '../context/CursorContext';
import '../styles/warp-carousel.css';

/**
 * Projects Component (Section 3 — Projects)
 * Integrates the cinematic 3D Warp Carousel with perspective movement,
 * depth translateZ recession, drag/touch gestures, and category filters.
 */
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { setCursorVariant } = useCursor();

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="warp-projects-section full-page-section">
      <div className="warp-projects-container">
        {/* Section Header with smooth entrance */}
        <motion.div
          className="section-header"
          style={{ marginBottom: '20px' }}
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
          className="warp-filter-bar"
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
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* 3D Warp Carousel Showcase */}
        <WarpCarousel projects={filteredProjects} />
      </div>
    </section>
  );
}
