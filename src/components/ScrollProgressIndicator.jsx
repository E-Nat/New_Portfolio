import React from 'react';
import '../styles/scroll-indicator.css';

/**
 * ScrollProgressIndicator Component
 * Minimal monochrome vertical dot indicator on the right edge.
 * Highlights the active section and provides one-click slide navigation.
 */
export default function ScrollProgressIndicator({ activeSection, onNavigate }) {
  const sections = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About & Skills' },
    { id: 'education', label: 'Education' },
    { id: 'projects', label: 'Projects' },
    { id: 'why-me', label: 'Why Me' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleClick = (id) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="scroll-indicator-wrapper" aria-label="Page section navigation">
      {sections.map((sec) => {
        const isActive = activeSection === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            className={`indicator-dot-btn ${isActive ? 'active' : ''}`}
            onClick={() => handleClick(sec.id)}
            aria-label={`Scroll to ${sec.label}`}
            aria-current={isActive ? 'true' : undefined}
          >
            <span className="indicator-dot-inner" />
            <span className="indicator-tooltip">{sec.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
