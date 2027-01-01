'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_CATEGORIES } from '@/data/portfolio';
import TechIcon from './TechIcon';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Skills' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Dev Tools' },
  { id: 'concepts', label: 'Concepts' },
  { id: 'ai-tools', label: 'AI Tools' },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black,transparent)]" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="section-eyebrow">
              <span className="font-mono text-amberwarm">02</span>
              <span className="h-px w-6 bg-amberwarm/50" />
              Technical Skills
            </span>
            <h2 className="section-heading mt-3">
              Full-stack Java toolkit &amp; development workflow.
            </h2>
            <p className="section-sub mt-3">
              Technologies, frameworks, databases, and developer tools I use to build
              scalable end-to-end web applications.
            </p>
          </div>
        </motion.div>

        {/* Filter Pills */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter technical skills by category"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(option.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-[13px] ${
                  isSelected
                    ? 'text-[#050a0f]'
                    : 'border border-white/10 bg-white/[0.03] text-slatecool-soft hover:border-amberwarm/40 hover:text-cream'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skills-filter-active"
                    className="absolute inset-0 rounded-full bg-amberwarm"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{option.label}</span>
              </button>
            );
          })}
        </div>

        {/* Bento Categories Grid */}
        <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`glass-panel group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-colors duration-300 hover:border-amberwarm/35 ${
                  category.id === 'tools' || category.id === 'backend'
                    ? 'md:col-span-2 lg:col-span-2'
                    : ''
                }`}
              >
                {/* Soft hover corner glow */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-amberwarm/0 blur-2xl transition-colors duration-500 group-hover:bg-amberwarm/[0.09]" />

                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amberwarm-light">
                        {category.eyebrow}
                      </span>
                      <h3 className="mt-1 text-lg font-semibold tracking-tight text-cream">
                        {category.title}
                      </h3>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slatecool-muted">
                      {String(category.skills.length).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slatecool-muted sm:text-[13px]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-xs font-medium text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-amberwarm/45 hover:bg-white/[0.07] sm:text-[13px]"
                    >
                      <TechIcon iconKey={skill.iconKey} size={16} label={skill.name} />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
