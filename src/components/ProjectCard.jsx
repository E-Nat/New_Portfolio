import React from 'react';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { Github } from './Icons';
import '../styles/sections.css';

/**
 * ProjectCard Component
 * Reusable card displaying project thumbnail, title, description,
 * tech stack pills, and action links in monochrome liquid-glass style.
 */
export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      {/* Thumbnail with overlay & category tag */}
      <div className="project-thumbnail-wrapper">
        <img
          src={project.image}
          alt={project.title}
          className="project-thumbnail"
          loading="lazy"
          onError={(e) => {
            // Fallback placeholder pattern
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

        {/* Technologies List */}
        <div className="project-tags">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        {/* Card Footer Action Links */}
        <div className="project-card-footer">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-action-link"
            aria-label={`View source code for ${project.title} on GitHub`}
          >
            <Github size={15} />
            <span>Code</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action-link primary"
              aria-label={`View live demo for ${project.title}`}
            >
              <span>Demo</span>
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
