import React from 'react'
import { motion } from 'framer-motion'
import { PROFILE } from '../data/portfolioData'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section__eyebrow">01 / About Me</span>
          <h2 className="section__title">Engineering Reliable Web Applications from Database to UI</h2>
        </motion.div>

        <div className="about__grid">
          <motion.div
            className="about__narrative"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="about__paragraph">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.dl
            className="about__highlights"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {PROFILE.aboutHighlights.map((item) => (
              <div key={item.label} className="about__highlight-item">
                <dt className="about__highlight-label">{item.label}</dt>
                <dd className="about__highlight-value">{item.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}

