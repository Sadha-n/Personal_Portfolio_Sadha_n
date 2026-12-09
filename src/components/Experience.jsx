import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { EXPERIENCE } from '../data/portfolioData'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section__eyebrow">03 / Experience</span>
          <h2 className="section__title">Internship Experience</h2>
          <p className="section__subtitle">
            Hands-on industry training and application development across the Java Full Stack lifecycle.
          </p>
        </motion.div>

        <div className="experience__list">
          {EXPERIENCE.map((item) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              className="experience__card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="experience__header">
                <div className="experience__title-group">
                  <div className="experience__icon" aria-hidden="true">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h3 className="experience__role">{item.role}</h3>
                    <p className="experience__company">{item.company}</p>
                  </div>
                </div>

                <div className="experience__meta">
                  <span className="experience__meta-item">
                    <Calendar size={14} aria-hidden="true" />
                    {item.duration}
                  </span>
                  <span className="experience__meta-item">
                    <MapPin size={14} aria-hidden="true" />
                    {item.location}
                  </span>
                </div>
              </div>

              <ul className="experience__responsibilities">
                {item.responsibilities.map((point, index) => (
                  <li key={index} className="experience__responsibility">
                    {point}
                  </li>
                ))}
              </ul>

              <div className="experience__tags" aria-label="Technologies applied">
                {item.technologies.map((tech) => (
                  <span key={tech} className="experience__tag">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

