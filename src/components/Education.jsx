import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { EDUCATION } from '../data/portfolioData'
import './Education.css'

export default function Education() {
  return (
    <section id="education" className="section section--alt">
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section__eyebrow">05 / Education</span>
          <h2 className="section__title">Academic Background</h2>
          <p className="section__subtitle">
            Consistent academic performance across computer science engineering and pre-university studies.
          </p>
        </motion.div>

        <ol className="education__timeline">
          {EDUCATION.map((item, idx) => (
            <motion.li
              key={item.degree}
              className="education__item"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="education__marker" aria-hidden="true">
                <GraduationCap size={16} />
              </div>

              <div className="education__card">
                <div className="education__top">
                  <div>
                    <h3 className="education__degree">{item.degree}</h3>
                    <p className="education__institution">{item.institution}</p>
                  </div>
                  <span className="education__duration">{item.duration}</span>
                </div>

                <div className="education__bottom">
                  <span className="education__score">{item.score}</span>
                  <span className="education__location">
                    <MapPin size={14} aria-hidden="true" />
                    {item.location}
                  </span>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

