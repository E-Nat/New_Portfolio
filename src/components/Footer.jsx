import React from 'react';
import { ArrowUp } from 'lucide-react';
import '../styles/sections.css';

/**
 * Footer Component
 * Minimalist monochrome footer with copyright and smooth back-to-top button.
 */
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <p className="footer-copy">
            © {new Date().getFullYear()} E-Nat. All rights reserved. Built with React & Vite.
          </p>

          <button
            type="button"
            className="footer-back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
