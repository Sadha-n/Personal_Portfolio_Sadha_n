import React from 'react'
import { ArrowUp } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { PROFILE } from '../data/portfolioData'
import './Footer.css'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__identity">
          <span className="footer__name">{PROFILE.name}</span>
          <span className="footer__dot" aria-hidden="true">·</span>
          <span className="footer__role">Software Developer</span>
        </div>

        <p className="footer__copyright">
          &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>

        <div className="footer__actions">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social"
            aria-label="GitHub Profile"
          >
            <FaGithub size={17} aria-hidden="true" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedinIn size={16} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="footer__top-btn"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}

