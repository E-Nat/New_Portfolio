import React from 'react';
import { motion } from 'motion/react';
import { Layout, Code2, Cpu, Users, Briefcase } from 'lucide-react';
import { experienceData } from '../data/experience';
import { useCursor } from '../context/CursorContext';
import '../styles/experience.css';

/**
 * Experience Component (Section 4 — Why Me / Experience)
 * Highlights core engineering strengths and timeline achievements.
 */
export default function Experience() {
  const { setCursorVariant } = useCursor();

  const getPillarIcon = (icon) => {
    switch (icon) {
      case 'layout':
        return <Layout size={20} />;
      case 'code':
        return <Code2 size={20} />;
      case 'cpu':
        return <Cpu size={20} />;
      default:
        return <Users size={20} />;
    }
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

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="why-me" className="experience-section full-page-section">
      <div className="experience-container">
        {/* Section Heading with animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-header"
          style={{ textAlign: 'left', maxWidth: '800px', margin: '0 0 28px 0' }}
        >
          <h2 className="section-main-heading">
            <span>{experienceData.heading}</span>
          </h2>
          <p className="section-subtitle" style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            {experienceData.subtitle}
          </p>
        </motion.div>

        {/* Content Grid */}
        <motion.div
          className="experience-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          {/* Left Column: 4 Value Pillars */}
          <div className="pillars-grid">
            {experienceData.pillars.map((pillar) => (
              <motion.div
                key={pillar.id}
                className="pillar-card"
                variants={itemVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <div className="pillar-icon-box">
                  {getPillarIcon(pillar.icon)}
                </div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Timeline / Experience Highlights */}
          <motion.div className="experience-timeline-panel" variants={itemVariants}>
            <div className="timeline-panel-title">
              <Briefcase size={18} />
              <span>Track Record & Education</span>
            </div>

            <div className="timeline-items">
              {experienceData.timeline.map((item, idx) => (
                <div key={idx} className="timeline-item">
                  <span className="timeline-period">{item.period}</span>
                  <h4 className="timeline-role">{item.role}</h4>
                  <span className="timeline-org">{item.organization}</span>
                  <p className="timeline-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
