import React, { useState } from 'react';
import { Mail, Send, MessageSquare, Check, AlertCircle } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo } from '../data/skills';
import '../styles/sections.css';

/**
 * Contact Component
 * Professional contact section with email, GitHub, LinkedIn,
 * and an interactive message form with validation feedback.
 */
export default function Contact() {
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

    // Simulate instant responsive submission
    setTimeout(() => {
      setStatus({
        submitting: false,
        submitted: true,
        error: null
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <MessageSquare size={13} />
            <span>Get in Touch</span>
          </div>
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-subtitle">
            I am currently looking for job and internship opportunities in Web Development. Reach out to discuss open roles or collaborations.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Links & Info */}
          <div className="contact-info-panel">
            {/* Email Card */}
            <a
              href={`mailto:${personalInfo.socialLinks.email}`}
              className="contact-card-link"
              title="Send an email"
            >
              <div className="contact-card-icon">
                <Mail size={20} />
              </div>
              <div className="contact-card-text">
                <span className="contact-card-label">Email</span>
                <span className="contact-card-val">{personalInfo.socialLinks.email}</span>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href={personalInfo.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card-link"
              title="Visit LinkedIn Profile"
            >
              <div className="contact-card-icon">
                <Linkedin size={20} />
              </div>
              <div className="contact-card-text">
                <span className="contact-card-label">LinkedIn</span>
                <span className="contact-card-val">in/sokny-enat</span>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={personalInfo.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card-link"
              title="Visit GitHub Repositories"
            >
              <div className="contact-card-icon">
                <Github size={20} />
              </div>
              <div className="contact-card-text">
                <span className="contact-card-label">GitHub</span>
                <span className="contact-card-val">github.com/enat-dev</span>
              </div>
            </a>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-panel">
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

              <button
                type="submit"
                className="btn btn-primary"
                disabled={status.submitting}
                style={{ alignSelf: 'flex-start', marginTop: '6px' }}
              >
                <span>{status.submitting ? 'Sending...' : 'Send Message'}</span>
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
