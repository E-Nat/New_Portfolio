import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Mail, ArrowUpRight, ArrowUp, FileText } from 'lucide-react';
import { Github, Linkedin, Telegram } from './Icons';
import { personalInfo } from '../data/skills';
import { useCursor } from '../context/CursorContext';
import '../styles/contact.css';

/**
 * Contact Component (Section 05 — Final Contact Section)
 * Full-screen editorial contact layout with large typography,
 * staggered line reveals, interactive contact links list,
 * floating 3D portrait frame, animated SVG curved line, and minimal footer.
 */
export default function Contact() {
  const { setCursorVariant } = useCursor();
  const portraitRef = useRef(null);

  // 3D tilt tracking for portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 250 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const portraitRotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const portraitRotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const handlePortraitMouseMove = (e) => {
    if (!portraitRef.current || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePortraitMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setCursorVariant('default');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Animation variants
  const lineVariants = {
    hidden: { y: '110%', opacity: 0 },
    visible: (i) => ({
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.65,
        delay: 0.1 + i * 0.15,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  };

  const fadeUpVariant = (delay = 0) => ({
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  });

  const contactLinks = [
    {
      id: 'email',
      label: 'Email',
      value: personalInfo.socialLinks.email,
      href: `mailto:${personalInfo.socialLinks.email}`,
      icon: <Mail size={18} />
    },
    {
      id: 'telegram',
      label: 'Telegram',
      value: personalInfo.socialLinks.telegramHandle,
      href: personalInfo.socialLinks.telegram,
      icon: <Telegram size={18} />,
      isExternal: true
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/E-Nat',
      href: personalInfo.socialLinks.github,
      icon: <Github size={18} />,
      isExternal: true
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/sokny-enat',
      href: personalInfo.socialLinks.linkedin,
      icon: <Linkedin size={18} />,
      isExternal: true
    },
    {
      id: 'resume',
      label: 'Resume / CV',
      value: 'E-Nat_Developer_CV.pdf',
      href: '#',
      icon: <FileText size={18} />,
      isExternal: true
    }
  ];

  return (
    <section id="contact" className="contact-final-section full-page-section">
      {/* Subtle Thin Grid Lines Overlay */}
      <div className="contact-grid-overlay" aria-hidden="true" />

      {/* Decorative Animated SVG Curved Line */}
      <svg
        className="contact-svg-curved-line"
        viewBox="0 0 1440 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M -50 140 C 280 180, 560 40, 840 120 C 1120 180, 1300 60, 1500 110"
          className="curved-line-path"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.7 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      {/* Main Editorial Content Container */}
      <div className="contact-main-wrapper">
        <div className="contact-editorial-grid">
          {/* Left Column: Heading, Bio Text, & Contact List */}
          <div className="contact-left-column">
            {/* 2. Main Heading: Staggered Line Reveals */}
            <motion.h2
              className="contact-editorial-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
            >
              <span className="heading-line-mask">
                <motion.span custom={0} variants={lineVariants} style={{ display: 'block' }}>
                  Let's Build
                </motion.span>
              </span>
              <span className="heading-line-mask">
                <motion.span custom={1} variants={lineVariants} style={{ display: 'block' }}>
                  Something.
                </motion.span>
              </span>
            </motion.h2>

            {/* 3. Introduction Text */}
            <motion.div
              className="contact-bio-paragraphs"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
            >
              <motion.p variants={fadeUpVariant(0.35)} className="contact-bio-text lead">
                I'm a fourth-year Computer Science & Engineering student passionate about web development.
              </motion.p>
              <motion.p variants={fadeUpVariant(0.45)} className="contact-bio-text">
                I'm currently looking for internship and job opportunities where I can grow my skills, contribute to real-world projects, and learn from experienced developers.
              </motion.p>
              <motion.p variants={fadeUpVariant(0.55)} className="contact-bio-text">
                Have an opportunity or project in mind? I'd love to hear from you.
              </motion.p>
            </motion.div>

            {/* 4. Contact Information: Vertical List with Monochrome Icons */}
            <motion.div
              className="contact-links-list"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
            >
              {contactLinks.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  target={item.isExternal ? '_blank' : undefined}
                  rel={item.isExternal ? 'noopener noreferrer' : undefined}
                  className="contact-link-row"
                  variants={fadeUpVariant(0.6 + idx * 0.08)}
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.25 }}
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                  aria-label={`${item.label}: ${item.value}`}
                >
                  <div className="contact-link-left">
                    <div className="contact-link-icon-box">
                      {item.icon}
                    </div>
                    <div>
                      <div className="contact-link-label">{item.label}</div>
                      <div className="contact-link-val">{item.value}</div>
                    </div>
                  </div>

                  <ArrowUpRight size={18} className="contact-link-arrow" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right Column: 5. Portrait Frame */}
          <div className="contact-right-column">
            <motion.div
              ref={portraitRef}
              className="contact-portrait-container"
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
              onMouseEnter={() => setCursorVariant('hover')}
            >
              <motion.div
                className="contact-portrait-frame"
                style={{
                  rotateX: portraitRotateX,
                  rotateY: portraitRotateY
                }}
              >
                {/* Soft Glass Reflection Sheen */}
                <div className="contact-portrait-sheen" />

                <div className="contact-portrait-inner">
                  <img
                    src="/assets/profile.png"
                    alt="E-Nat — Computer Science & Engineering Student"
                    className="contact-portrait-img"
                    loading="lazy"
                  />
                </div>

                {/* Floating Status Pill on Portrait */}
                <div className="contact-portrait-status">
                  <span className="status-dot" />
                  <span>Open for Opportunities</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 8. Final Minimalist Footer */}
      <footer className="contact-footer">
        <div className="container">
          <div className="contact-footer-inner">
            <div className="contact-footer-copy">
              <span>© {new Date().getFullYear()} E-Nat.</span>
              <span className="contact-footer-bullet">•</span>
              <span>Designed & Developed by E-Nat.</span>
            </div>

            <motion.button
              type="button"
              className="contact-back-top-btn"
              onClick={scrollToTop}
              aria-label="Back to Top"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <span>Back to Top</span>
              <ArrowUp size={14} />
            </motion.button>
          </div>
        </div>
      </footer>
    </section>
  );
}
