import React from 'react'
import { motion } from 'framer-motion'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import TechIcon from './TechIcon'
import './Skills.css'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section__eyebrow">02 / Technical Skills</span>
          <h2 className="section__title">Core Stack, Frameworks &amp; Tools</h2>
          <p className="section__subtitle">
            Organized by engineering domain across backend Java ecosystems, relational databases,
            frontend development, and developer tooling.
          </p>
        </motion.div>

        <motion.div
          className="skills__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {SKILL_CATEGORIES.map((category) => (
            <motion.div
              key={category.id}
              className="skills__category"
              variants={cardVariants}
            >
              <div className="skills__category-header">
                <h3 className="skills__category-title">{category.title}</h3>
                <span className="skills__category-count">{category.skills.length}</span>
              </div>

              <ul className="skills__list">
                {category.skills.map((skill) => (
                  <li key={skill.name} className="skills__item">
                    <span className="skills__icon-wrap">
                      <TechIcon iconKey={skill.iconKey} size={18} label={skill.name} />
                    </span>
                    <span className="skills__name">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

