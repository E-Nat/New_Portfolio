import React from 'react';
import LiquidBackground from './components/LiquidBackground';
import Navbar from './components/Navbar';
import ScrollProgressIndicator from './components/ScrollProgressIndicator';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import Education from './components/Education';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { CursorProvider } from './context/CursorContext';
import { useFullPageScroll } from './hooks/useFullPageScroll';

/**
 * Main Application Component
 * Coordinates the full-page section-by-section scroll experience,
 * Custom Cursor with Spotlight, and Framer Motion animation systems.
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
          {/* Section 1: Home */}
          <Hero />

          {/* Section 2: About Me & My Skills */}
          <AboutSection />

          {/* Section 3: Education */}
          <Education />

          {/* Section 4: Featured Projects */}
          <Projects />

          {/* Section 5: Why Me / Experience */}
          <Experience />

          {/* Section 6: Contact & Footer */}
          <Contact />
        </main>
      </div>
    </CursorProvider>
  );
}

export default App;
