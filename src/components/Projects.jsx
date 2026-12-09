import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, CheckCircle2, Maximize2, X, Layers, Server, Database, Layout } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import quickbiteImg from '../assets/quickbite-preview.jpg'
import { PROJECTS } from '../data/portfolioData'
import TechIcon from './TechIcon'
import './Projects.css'

function QuickBitePreview({ onOpenLightbox }) {
  const [activeTab, setActiveTab] = useState('customer')

  return (
    <div className="project-preview">
      <div className="project-preview__bar">
        <div className="project-preview__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="project-preview__tabs" role="tablist" aria-label="Quick Bites module preview">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'customer'}
            className={`project-preview__tab ${activeTab === 'customer' ? 'project-preview__tab--active' : ''}`}
            onClick={() => setActiveTab('customer')}
          >
            Customer App
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'vendor'}
            className={`project-preview__tab ${activeTab === 'vendor' ? 'project-preview__tab--active' : ''}`}
            onClick={() => setActiveTab('vendor')}
          >
            Vendor Portal
          </button>
        </div>
      </div>

      {activeTab === 'customer' ? (
        <div className="project-preview__media-wrap">
          <img
            src={quickbiteImg}
            alt="Quick Bites customer application screenshots showing Home, Restaurant Menu, Cart, Checkout, Order Success, Orders, Order Details, and Profile pages"
            className="project-preview__img"
            loading="lazy"
          />
          <button
            type="button"
            className="project-preview__zoom"
            onClick={onOpenLightbox}
            aria-label="Enlarge Quick Bites screenshots"
          >
            <Maximize2 size={14} aria-hidden="true" />
            <span>Inspect Screens</span>
          </button>
        </div>
      ) : (
        <div className="project-arch">
          <div className="project-arch__header">
            <span className="project-arch__badge">QuickBite-Vendor-Dashboard</span>
            <span className="project-arch__sub">Admin Module Architecture</span>
          </div>

          <div className="project-arch__layers">
            <div className="project-arch__layer">
              <div className="project-arch__layer-title">
                <Layout size={15} aria-hidden="true" />
                <span>JSP Views</span>
              </div>
              <div className="project-arch__chips">
                <span>dashboard.jsp</span>
                <span>restaurants.jsp</span>
                <span>menu.jsp</span>
                <span>orders.jsp</span>
              </div>
            </div>

            <div className="project-arch__layer">
              <div className="project-arch__layer-title">
                <Server size={15} aria-hidden="true" />
                <span>Servlet Controllers</span>
              </div>
              <div className="project-arch__chips">
                <span>DashboardServlet</span>
                <span>AddRestaurantServlet</span>
                <span>AddMenuServlet</span>
                <span>OrderStatus</span>
              </div>
            </div>

            <div className="project-arch__layer">
              <div className="project-arch__layer-title">
                <Database size={15} aria-hidden="true" />
                <span>DAO + Shared MySQL</span>
              </div>
              <div className="project-arch__chips">
                <span>JDBC DAO Layer</span>
                <span>Users &amp; Auth</span>
                <span>Restaurants &amp; Menus</span>
                <span>Synced Orders</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function FashionStorePreview() {
  return (
    <div className="project-preview">
      <div className="project-preview__bar">
        <div className="project-preview__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="project-preview__url">github.com/Sadha-n/fashionstore</span>
      </div>

      <div className="project-arch">
        <div className="project-arch__header">
          <span className="project-arch__badge">Maven WAR · Jakarta Servlet 6.0</span>
          <span className="project-arch__sub">MVC Storefront Architecture</span>
        </div>

        <div className="project-arch__layers">
          <div className="project-arch__layer">
            <div className="project-arch__layer-title">
              <Layout size={15} aria-hidden="true" />
              <span>Presentation (JSP / HTML / CSS)</span>
            </div>
            <div className="project-arch__chips">
              <span>index.jsp</span>
              <span>login.jsp</span>
              <span>register.jsp</span>
              <span>Product Catalog</span>
            </div>
          </div>

          <div className="project-arch__layer">
            <div className="project-arch__layer-title">
              <Layers size={15} aria-hidden="true" />
              <span>Controller &amp; Business Logic</span>
            </div>
            <div className="project-arch__chips">
              <span>Java Servlets</span>
              <span>Session Handling</span>
              <span>Customer Flows</span>
            </div>
          </div>

          <div className="project-arch__layer">
            <div className="project-arch__layer-title">
              <Database size={15} aria-hidden="true" />
              <span>Persistence (JDBC + MySQL)</span>
            </div>
            <div className="project-arch__chips">
              <span>mysql-connector-j</span>
              <span>Product Listings</span>
              <span>User Records</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false)
    }
    if (lightboxOpen) {
      window.addEventListener('keydown', onKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [lightboxOpen])

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section__eyebrow">04 / Projects</span>
          <h2 className="section__title">Featured Engineering Projects</h2>
          <p className="section__subtitle">
            Full-stack Java web applications built with MVC architecture, DAO design pattern, relational
            MySQL databases, and clean user interfaces.
          </p>
        </motion.div>

        <div className="projects__list">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="project-card__media">
                {project.previewType === 'quickbite' ? (
                  <QuickBitePreview onOpenLightbox={() => setLightboxOpen(true)} />
                ) : (
                  <FashionStorePreview />
                )}
              </div>

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span className="project-card__index">Project {project.index}</span>
                  <span className="project-card__duration">{project.duration}</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__arch">{project.architecture}</p>
                <p className="project-card__description">{project.description}</p>

                <div className="project-card__tech-group" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <span key={tech.name} className="project-card__tech-pill">
                      <TechIcon iconKey={tech.iconKey} size={14} label={tech.name} />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>

                <ul className="project-card__features">
                  {project.features.map((feature, fIdx) => (
                    <li key={fIdx} className="project-card__feature">
                      <CheckCircle2 size={15} className="project-card__feature-icon" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-card__actions">
                  {project.repositories.map((repo, rIdx) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn ${rIdx === 0 ? 'btn--primary' : 'btn--secondary'}`}
                    >
                      <FaGithub size={16} aria-hidden="true" />
                      <span>{repo.label}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Quick Bites application screenshots"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              className="lightbox__content"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox__header">
                <span className="lightbox__title">Quick Bites — Application Screens</span>
                <button
                  type="button"
                  className="lightbox__close"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close screenshot preview"
                >
                  <X size={18} />
                </button>
              </div>
              <img
                src={quickbiteImg}
                alt="Quick Bites customer application full screen gallery"
                className="lightbox__img"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

