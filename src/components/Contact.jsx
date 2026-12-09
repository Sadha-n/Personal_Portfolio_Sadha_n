import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Copy, Check, ArrowUpRight, Download } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { PROFILE } from '../data/portfolioData'
import './Contact.css'

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null)

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2000)
    } catch {
      // Clipboard API fallback not needed when link is directly clickable
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section__eyebrow">06 / Contact</span>
          <h2 className="section__title">Let&apos;s Connect</h2>
          <p className="section__subtitle">
            I am actively seeking Software Developer, Java Developer, and Java Full Stack Developer
            opportunities. Reach out directly via email, phone, or LinkedIn.
          </p>
        </motion.div>

        <div className="contact__grid">
          <motion.div
            className="contact__cta-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="contact__cta-kicker">Open to Full-Time Roles &amp; Internships</p>
            <h3 className="contact__cta-title">
              Ready to contribute to engineering teams building scalable Java &amp; full-stack applications.
            </h3>
            <p className="contact__cta-copy">
              Based in Bengaluru and available to connect with recruiters and hiring managers. Feel free
              to email me directly or download my resume for a complete overview.
            </p>
            <div className="contact__cta-actions">
              <a
                href={`mailto:${PROFILE.email}?subject=Software%20Developer%20Opportunity`}
                className="btn btn--primary"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Send an Email</span>
              </a>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="btn btn--secondary"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="contact__channels"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Email */}
            <div className="contact__channel-card">
              <a href={`mailto:${PROFILE.email}`} className="contact__channel-main">
                <span className="contact__channel-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="contact__channel-label">Email</span>
                  <span className="contact__channel-value">{PROFILE.email}</span>
                </div>
              </a>
              <button
                type="button"
                className="contact__copy-btn"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>

            {/* Phone */}
            <div className="contact__channel-card">
              <a href={PROFILE.phoneHref} className="contact__channel-main">
                <span className="contact__channel-icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <span className="contact__channel-label">Phone</span>
                  <span className="contact__channel-value">{PROFILE.phone}</span>
                </div>
              </a>
              <button
                type="button"
                className="contact__copy-btn"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                aria-label="Copy phone number"
                title="Copy phone number"
              >
                {copiedField === 'phone' ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>

            {/* LinkedIn */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__channel-card contact__channel-card--link"
            >
              <div className="contact__channel-main">
                <span className="contact__channel-icon" aria-hidden="true">
                  <FaLinkedinIn size={18} />
                </span>
                <div>
                  <span className="contact__channel-label">LinkedIn</span>
                  <span className="contact__channel-value">linkedin.com/in/sadha-n</span>
                </div>
              </div>
              <ArrowUpRight size={17} className="contact__external-icon" aria-hidden="true" />
            </a>

            {/* GitHub */}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__channel-card contact__channel-card--link"
            >
              <div className="contact__channel-main">
                <span className="contact__channel-icon" aria-hidden="true">
                  <FaGithub size={18} />
                </span>
                <div>
                  <span className="contact__channel-label">GitHub</span>
                  <span className="contact__channel-value">github.com/Sadha-n</span>
                </div>
              </div>
              <ArrowUpRight size={17} className="contact__external-icon" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

