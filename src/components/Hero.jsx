import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import portraitImg from '../assets/sadha-portrait.jpg'
import { PROFILE } from '../data/portfolioData'
import './Hero.css'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  const scrollToProjects = (e) => {
    e.preventDefault()
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero__meta" variants={itemVariants}>
            <span className="hero__badge">
              <span className="hero__badge-dot" aria-hidden="true" />
              2026 B.E. CSE Graduate · TAP Academy Intern
            </span>
            <span className="hero__location">
              <MapPin size={14} aria-hidden="true" />
              {PROFILE.location}
            </span>
          </motion.div>

          <motion.h1 className="hero__name" variants={itemVariants}>
            {PROFILE.name}
          </motion.h1>

          <motion.p className="hero__role" variants={itemVariants}>
            {PROFILE.title}
          </motion.p>

          <motion.p className="hero__intro" variants={itemVariants}>
            {PROFILE.heroIntro}
          </motion.p>

          <motion.div className="hero__actions" variants={itemVariants}>
            <a
              href="#projects"
              className="btn btn--primary"
              onClick={scrollToProjects}
            >
              <span>View Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="btn btn--secondary"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          <motion.div className="hero__links" variants={itemVariants}>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social"
              aria-label="GitHub profile (opens in new tab)"
            >
              <FaGithub size={17} aria-hidden="true" />
              <span>github.com/Sadha-n</span>
            </a>

            <span className="hero__links-sep" aria-hidden="true" />

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social"
              aria-label="LinkedIn profile (opens in new tab)"
            >
              <FaLinkedinIn size={16} aria-hidden="true" />
              <span>linkedin.com/in/sadha-n</span>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__media"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__portrait-frame">
            <img
              src={portraitImg}
              alt="Sadha N — Software Developer"
              className="hero__portrait"
              loading="eager"
              decoding="async"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

