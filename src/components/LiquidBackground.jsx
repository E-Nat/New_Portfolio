import React from 'react';
import '../styles/liquid-background.css';

/**
 * LiquidBackground Component
 * Renders ambient subtle monochrome liquid shapes and faint grid overlay.
 */
export default function LiquidBackground() {
  return (
    <div className="liquid-bg-container" aria-hidden="true">
      <div className="liquid-grid-overlay" />
      <div className="liquid-blob liquid-blob-1" />
      <div className="liquid-blob liquid-blob-2" />
      <div className="liquid-blob liquid-blob-3" />
      <div className="liquid-vignette" />
    </div>
  );
}
