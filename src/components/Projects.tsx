'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  Layout,
  Maximize2,
  Server,
  X,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PROJECTS } from '@/data/portfolio';
import TechIcon from './TechIcon';

function QuickBitePreview({ onOpenLightbox }: { onOpenLightbox: () => void }) {
  const [activeTab, setActiveTab] = useState<'customer' | 'vendor'>('customer');

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#070f16]">
      {/* Window chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>

        <div
          className="flex items-center gap-1 rounded-full border border-white/10 bg-[#050a0f]/80 p-0.5"
          role="tablist"
          aria-label="Quick Bites preview switcher"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'customer'}
            onClick={() => setActiveTab('customer')}
            className={`relative rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
              activeTab === 'customer'
                ? 'bg-amberwarm text-[#050a0f]'
                : 'text-slatecool-muted hover:text-cream'
            }`}
          >
            Customer App
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'vendor'}
            onClick={() => setActiveTab('vendor')}
            className={`relative rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
              activeTab === 'vendor'
                ? 'bg-amberwarm text-[#050a0f]'
                : 'text-slatecool-muted hover:text-cream'
            }`}
          >
            Vendor Portal
          </button>
        </div>
      </div>

      {activeTab === 'customer' ? (
        <div className="group relative flex-1 overflow-hidden bg-[#0a141d]">
          <img
            src="/images/quickbite-preview.jpg"
            alt="Quick Bites customer application screenshots showing Home, Restaurant Menu, Cart, Checkout, Order Success, Orders, Order Details, and Profile pages"
            className="h-full min-h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050a0f]/75 via-transparent to-transparent" />
          <button
            type="button"
            onClick={onOpenLightbox}
            className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#050a0f]/80 px-3.5 py-1.5 text-xs font-medium text-cream backdrop-blur-md transition-all hover:border-amberwarm hover:bg-amberwarm hover:text-[#050a0f]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inspect Screens</span>
          </button>
        </div>
      ) : (
        <ArchitecturePanel
          badge="QuickBite-Vendor-Dashboard"
          subtitle="Admin Module Architecture"
          layers={[
            {
              icon: Layout,
              title: 'JSP Views',
              chips: ['dashboard.jsp', 'restaurants.jsp', 'menu.jsp', 'orders.jsp'],
            },
            {
              icon: Server,
              title: 'Servlet Controllers',
              chips: ['DashboardServlet', 'AddRestaurantServlet', 'AddMenuServlet', 'OrderStatus'],
            },
            {
              icon: Database,
              title: 'DAO + Shared MySQL',
              chips: ['JDBC DAO Layer', 'Users & Auth', 'Restaurants & Menus', 'Synced Orders'],
            },
          ]}
        />
      )}
    </div>
  );
}

function FashionStorePreview() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#070f16]">
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>
        <span className="font-mono text-[11px] text-slatecool-muted">
          github.com/Sadha-n/fashionstore
        </span>
      </div>

      <ArchitecturePanel
        badge="Maven WAR · Jakarta Servlet 6.0"
        subtitle="MVC Storefront Architecture"
        layers={[
          {
            icon: Layout,
            title: 'Presentation (JSP / HTML5 / CSS3)',
            chips: ['index.jsp', 'login.jsp', 'register.jsp', 'Product Catalog'],
          },
          {
            icon: Layers,
            title: 'Controller & Business Logic',
            chips: ['Java Servlets', 'Session Handling', 'Customer Flows'],
          },
          {
            icon: Database,
            title: 'Persistence (JDBC + MySQL)',
            chips: ['mysql-connector-j', 'Product Listings', 'User Records'],
          },
        ]}
      />
    </div>
  );
}

interface LayerSpec {
  icon: typeof Layout;
  title: string;
  chips: string[];
}

function ArchitecturePanel({
  badge,
  subtitle,
  layers,
}: {
  badge: string;
  subtitle: string;
  layers: LayerSpec[];
}) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-4 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full border border-amberwarm/35 bg-amberwarm/10 px-3 py-1 font-mono text-[11px] text-amberwarm-light">
          {badge}
        </span>
        <span className="text-[11px] text-slatecool-muted">{subtitle}</span>
      </div>

      <div className="space-y-3">
        {layers.map((layer) => {
          const Icon = layer.icon;
          return (
            <div
              key={layer.title}
              className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5"
            >
              <div className="mb-2.5 flex items-center gap-2 text-xs font-medium text-cream">
                <Icon className="h-3.5 w-3.5 text-amberwarm-light" aria-hidden="true" />
                <span>{layer.title}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {layer.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-md border border-white/[0.07] bg-[#050a0f]/80 px-2 py-1 font-mono text-[10px] text-slatecool-soft"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Projects() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    if (lightboxOpen) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxOpen]);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-amberwarm/[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="section-eyebrow">
            <span className="font-mono text-amberwarm">04</span>
            <span className="h-px w-6 bg-amberwarm/50" />
            Selected Projects
          </span>
          <h2 className="section-heading mt-3">Featured engineering work.</h2>
          <p className="section-sub mt-3">
            Full-stack Java web applications architected with MVC patterns, DAO
            persistence layers, MySQL databases, and responsive user interfaces.
          </p>
        </motion.div>

        <div className="space-y-8">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-panel grid overflow-hidden rounded-[2rem] transition-colors duration-300 hover:border-amberwarm/35 lg:grid-cols-12"
            >
              {/* Preview pane */}
              <div className="p-4 sm:p-6 lg:col-span-5 lg:pr-0">
                {project.previewType === 'quickbite' ? (
                  <QuickBitePreview onOpenLightbox={() => setLightboxOpen(true)} />
                ) : (
                  <FashionStorePreview />
                )}
              </div>

              {/* Project details */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-amberwarm-light">
                      Project {project.index}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slatecool-muted">
                      {project.duration}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-cream sm:text-[1.85rem]">
                    {project.title}
                    <span className="block text-base font-normal text-slatecool-muted sm:mt-0.5 sm:text-lg">
                      {project.subtitle}
                    </span>
                  </h3>

                  <p className="mt-2 font-mono text-[11px] text-amberwarm-light/90">
                    {project.architecture}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slatecool-soft/90 sm:text-[15px]">
                    {project.description}
                  </p>

                  {/* Tech badges */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech.name}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-cream"
                      >
                        <TechIcon iconKey={tech.iconKey} size={13} label={tech.name} />
                        <span>{tech.name}</span>
                      </span>
                    ))}
                  </div>

                  {/* Feature checklist */}
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {project.features.map((feature, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slatecool-soft/85 sm:text-[13px]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amberwarm-light"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action links */}
                <div className="mt-8 flex flex-wrap gap-3 border-t border-white/[0.08] pt-6">
                  {project.repositories.map((repo, rIdx) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={rIdx === 0 ? 'btn-primary' : 'btn-secondary'}
                    >
                      <FaGithub className="h-4 w-4" aria-hidden="true" />
                      <span>{repo.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Screenshot Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Quick Bites application screenshots"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-obsidian-card shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <span className="text-sm font-medium text-cream">
                  Quick Bites — Application Screens
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-cream transition-colors hover:border-amberwarm hover:text-amberwarm-light"
                  aria-label="Close screenshot preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-[82vh] overflow-auto bg-[#050a0f] p-2">
                <img
                  src="/images/quickbite-preview.jpg"
                  alt="Quick Bites customer application full screen gallery"
                  className="h-auto w-full rounded-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
