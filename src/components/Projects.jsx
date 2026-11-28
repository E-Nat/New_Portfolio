import React, { useState } from 'react';
import { FolderGit2, Layers } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { projectsData, projectCategories } from '../data/projects';
import '../styles/sections.css';

/**
 * Projects Component
 * Displays filtered list of projects with modern monochrome liquid glass cards.
 */
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Layers size={13} />
            <span>Curated Works</span>
          </div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of web applications and system solutions engineered for performance, clean UI, and real-world utility.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="projects-filter-bar" role="tablist" aria-label="Project categories">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
