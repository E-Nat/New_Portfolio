import React, { useState } from 'react';
import { Folder, FileCode, Layers, Sparkles, ArrowUpRight } from 'lucide-react';
import '../styles/folder.css';

/**
 * FolderVisual Component
 * Elegant Liquid Glass portfolio folder with frosted glass layers,
 * displaying "My Portfolio" and "Portfolio", soft reflections, subtle 3D tilt,
 * and smooth floating animation in strict monochrome.
 */
export default function FolderVisual() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      x: -(y / rect.height) * 12,
      y: (x / rect.width) * 12
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      className="folder-container"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="folder-floating-wrapper"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
        }}
      >
        {/* Soft Ambient Monochrome Glow */}
        <div className="folder-ambient-glow" />

        {/* Floating Accent Badges around folder */}
        <div className="folder-floating-badge-1">
          <FileCode size={13} />
          <span>Web Dev</span>
        </div>
        <div className="folder-floating-badge-2">
          <Sparkles size={13} />
          <span>Clean Code</span>
        </div>

        {/* Liquid Glass Folder Body */}
        <div className="glass-folder">
          {/* Diagonal Glass Sheen Reflection */}
          <div className="folder-glass-sheen" />

          {/* Top Folder Tab with "My Portfolio" */}
          <div className="folder-tab">
            <span className="folder-tab-dot" />
            <span className="folder-tab-text">My Portfolio</span>
          </div>

          {/* Inner Layer Stack (Frosted Sheets Peeking) */}
          <div className="folder-inner-stack">
            {/* Sheet 1: Main Portfolio Sheet */}
            <div className="folder-sheet-back">
              <div className="folder-sheet-header">
                <div>
                  <h3 className="folder-label-main">Portfolio</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    Curated Works & Projects
                  </p>
                </div>
                <span className="folder-label-tag">v2026.4</span>
              </div>

              {/* Mini Preview Interactive Blocks */}
              <div className="folder-preview-row">
                <div className="folder-preview-card" title="Web Applications">
                  <Layers size={16} className="folder-preview-icon" />
                  <span className="folder-preview-title">Web Apps</span>
                </div>
                <div className="folder-preview-card" title="Architecture & Clean Code">
                  <FileCode size={16} className="folder-preview-icon" />
                  <span className="folder-preview-title">Frontend</span>
                </div>
                <div className="folder-preview-card" title="Engineering Projects">
                  <Folder size={16} className="folder-preview-icon" />
                  <span className="folder-preview-title">Systems</span>
                </div>
              </div>
            </div>

            {/* Front Flap Glass Banner */}
            <div className="folder-front-flap">
              <div className="folder-flap-meta">
                <Folder size={18} strokeWidth={1.8} />
                <div>
                  <div className="folder-flap-title">Selected Works</div>
                  <div className="folder-flap-count">6 Featured Repositories</div>
                </div>
              </div>

              <div className="folder-flap-status">
                <span className="status-dot" />
                <span>Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
