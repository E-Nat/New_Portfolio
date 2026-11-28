import React from 'react';
import LiquidBackground from './components/LiquidBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * Main Application Component
 * Single-page Liquid Glass Developer Portfolio.
 */
function App() {
  return (
    <div className="portfolio-app">
      {/* Ambient Liquid Glass Monochrome Background */}
      <LiquidBackground />

      {/* Floating Centered Glass Navigation */}
      <Navbar />

      {/* Main Sections Content */}
      <main>
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: About Me & My Skills */}
        <AboutSection />

        {/* Section 3: Featured Projects */}
        <Projects />

        {/* Section 4: Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
