import { useState, useEffect, useCallback, useRef } from 'react';

const SECTIONS = ['home', 'about', 'skills', 'education', 'projects', 'contact'];

/**
 * useFullPageScroll Hook
 * Manages full-page scroll tracking, active section detection,
 * smooth programmatic navigation, and keyboard navigation.
 */
export function useFullPageScroll() {
  const [activeSection, setActiveSection] = useState('home');
  const isNavigatingRef = useRef(false);

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      isNavigatingRef.current = true;
      setActiveSection(sectionId);
      el.scrollIntoView({ behavior: 'smooth' });

      // Reset navigating lock after smooth scroll finishes
      setTimeout(() => {
        isNavigatingRef.current = false;
      }, 700);
    }
  }, []);

  const scrollToNext = useCallback(() => {
    const currentIndex = SECTIONS.indexOf(activeSection);
    if (currentIndex < SECTIONS.length - 1) {
      scrollToSection(SECTIONS[currentIndex + 1]);
    }
  }, [activeSection, scrollToSection]);

  const scrollToPrev = useCallback(() => {
    const currentIndex = SECTIONS.indexOf(activeSection);
    if (currentIndex > 0) {
      scrollToSection(SECTIONS[currentIndex - 1]);
    }
  }, [activeSection, scrollToSection]);

  // Synchronize active section with IntersectionObserver
  useEffect(() => {
    const handleScroll = () => {
      if (isNavigatingRef.current) return;

      const scrollPos = window.scrollY + window.innerHeight * 0.4;
      for (const sectionId of SECTIONS) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard Navigation: ArrowUp / ArrowDown / PageUp / PageDown
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Do not intercept if user is typing in form inputs
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') {
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        scrollToNext();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        scrollToPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollToSection(SECTIONS[0]);
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollToSection(SECTIONS[SECTIONS.length - 1]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scrollToNext, scrollToPrev, scrollToSection]);

  return {
    activeSection,
    scrollToSection,
    scrollToNext,
    scrollToPrev,
    sections: SECTIONS
  };
}
