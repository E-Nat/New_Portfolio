import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, MessageSquare, Check, AlertCircle } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo } from '../data/skills';
import { useCursor } from '../context/CursorContext';
import Footer from './Footer';
import '../styles/sections.css';

/**
 * Contact Component (Section 5 — Contact)
 * Staggered contact cards, interactive message form, and smooth footer.
 */
export default function Contact() {
  const { setCursorVariant } = useCursor();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ submitting: false, submitted: false, error: 'Please fill in all required fields.' });
      return;
    }

    setStatus({ submitting: true, submitted: false, error: null });

    setTimeout(() => {
      setStatus({
        submitting: false,
        submitted: true,
        error: null
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="contact" className="section full-page-section" style={{ flexDirection: 'column', justifyContent: 'space-between' }}>
      <div className="container" style={{ width: '100%', margin: 'auto 0' }}>
        {/* Section Header with smooth slide-in */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-tag">
            <MessageSquare size={13} />
            <span>Get in Touch</span>
          </div>
          <h2 className="section-title">Let's Connect ↘</h2>
          <p className="section-subtitle">
            I am currently looking for job and internship opportunities in Web Development. Reach out to discuss open roles or collaborations.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Left Column: Direct Links & Info */}
          <motion.div
            className="contact-info-panel"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
          >
            {/* Email Card */}
            <motion.a
              href={`mailto:${personalInfo.socialLinks.email}`}
              className="contact-card-link"
              title="Send an email"
              variants={cardVariants}
              whileHover={{ x: 6 }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <div className="contact-card-icon">
                <Mail size={20} />
              </div>
              <div className="contact-card-text">
                <span className="contact-card-label">Email</span>
                <span className="contact-card-val">{personalInfo.socialLinks.email}</span>
              </div>
            </motion.a>

            {/* LinkedIn Card */}
            <motion.a
              href={personalInfo.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card-link"
              title="Visit LinkedIn Profile"
              variants={cardVariants}
              whileHover={{ x: 6 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="contact-card-icon">
                <Linkedin size={20} />
              </div>
              <div className="contact-card-text">
                <span className="contact-card-label">LinkedIn</span>
                <span className="contact-card-val">in/sokny-enat</span>
              </div>
            </motion.a>

            {/* GitHub Card */}
            <motion.a
              href={personalInfo.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card-link"
              title="Visit GitHub Repositories"
              variants={cardVariants}
              whileHover={{ x: 6 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="contact-card-icon">
                <Github size={20} />
              </div>
              <div className="contact-card-text">
                <span className="contact-card-label">GitHub</span>
                <span className="contact-card-val">github.com/enat-dev</span>
              </div>
            </motion.a>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            className="contact-form-panel"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  Your Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship / Project Inquiry"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="form-textarea"
                  required
                />
              </div>

              {status.error && (
                <div className="form-status-msg" style={{ color: 'var(--text-primary)' }}>
                  <AlertCircle size={16} />
                  <span>{status.error}</span>
                </div>
              )}

              {status.submitted && (
                <div className="form-status-msg" style={{ color: 'var(--text-primary)' }}>
                  <Check size={16} />
                  <span>Thank you! Your message has been prepared. I will respond promptly.</span>
                </div>
              )}

              <motion.button
                type="submit"
                className="btn btn-primary"
                disabled={status.submitting}
                style={{ alignSelf: 'flex-start', marginTop: '6px' }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <span>{status.submitting ? 'Sending...' : 'Send Message'}</span>
                <Send size={15} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Embedded Minimal Footer */}
      <Footer />
    </section>
  );
}
