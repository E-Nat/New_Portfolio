import React from 'react';
import LiquidBackground from './components/LiquidBackground';
import Navbar from './components/Navbar';
import ScrollProgressIndicator from './components/ScrollProgressIndicator';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { useFullPageScroll } from './hooks/useFullPageScroll';

/**
 * Main Application Component
 * Coordinates the full-page section-by-section scroll experience,
 * Framer Motion animations, minimal progress indicators, and Liquid Glass UI.
 */
function App() {
  const { activeSection, scrollToSection } = useFullPageScroll();

  return (
    <div className="portfolio-app">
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

        {/* Section 3: Featured Projects */}
        <Projects />

        {/* Section 4: Why Me / Experience */}
        <Experience />

        {/* Section 5: Contact & Footer */}
        <Contact />
      </main>
    </div>
  );
}

export default App;
