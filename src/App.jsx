import React from 'react';
import LiquidBackground from './components/LiquidBackground';
import Navbar from './components/Navbar';
import ScrollProgressIndicator from './components/ScrollProgressIndicator';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { CursorProvider } from './context/CursorContext';
import { useFullPageScroll } from './hooks/useFullPageScroll';

/**
 * Main Application Component
 * Coordinates the exact 5-section full-page scroll experience:
 * 01. Home | 02. About Me | 03. Skills | 04. Projects | 05. Contact
 */
function App() {
  const { activeSection, scrollToSection } = useFullPageScroll();

  return (
    <CursorProvider>
      <div className="portfolio-app">
        {/* Interactive Monochrome Custom Cursor & Spotlight */}
        <CustomCursor />

        {/* Ambient Liquid Glass Monochrome Background */}
        <LiquidBackground />

        {/* Floating Centered Glass Navigation */}
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        {/* Vertical Minimalist Monochrome Scroll Progress Indicator */}
        <ScrollProgressIndicator activeSection={activeSection} onNavigate={scrollToSection} />

        {/* Full-Page Presentation Slides */}
        <main className="snap-main-container">
          {/* Section 01: Home */}
          <Hero />

          {/* Section 02: About Me (Consolidated Intro, Strengths & Timeline) */}
          <AboutMe />

          {/* Section 03: Technical Skills */}
          <Skills />

          {/* Section 04: Featured Projects */}
          <Projects />

          {/* Section 05: Contact & Footer */}
          <Contact />
        </main>
      </div>
    </CursorProvider>
  );
}

export default App;
