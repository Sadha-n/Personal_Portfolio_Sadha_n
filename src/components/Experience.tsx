'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '@/data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-slatecool/30 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="section-eyebrow">
            <span className="font-mono text-amberwarm">03</span>
            <span className="h-px w-6 bg-amberwarm/50" />
            Experience
          </span>
          <h2 className="section-heading mt-3">Industry training &amp; hands-on engineering.</h2>
          <p className="section-sub mt-3">
            Practical software development experience building full-stack Java web
            applications from database design to user interface.
          </p>
        </motion.div>

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical glowing timeline rail */}
          <div className="absolute bottom-2 left-[9px] top-2 w-px bg-gradient-to-b from-amberwarm via-amberwarm/35 to-white/10 sm:left-[11px]" />

          <div className="space-y-8">
            {EXPERIENCE.map((item, idx) => (
              <motion.article
                key={item.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel group relative rounded-3xl p-6 transition-colors duration-300 hover:border-amberwarm/35 sm:p-8"
              >
                {/* Timeline node */}
                <span className="absolute -left-[22px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-amberwarm bg-obsidian sm:-left-[34px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-amberwarm-light" />
                </span>

                <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-start">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amberwarm/30 bg-amberwarm/10 text-amberwarm-light">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-cream sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-base font-medium text-amberwarm-light">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs text-slatecool-soft md:flex-col md:items-end md:gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px]">
                      <Calendar className="h-3.5 w-3.5 text-amberwarm-light" aria-hidden="true" />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-1 text-slatecool-muted">
                      <MapPin className="h-3.5 w-3.5 text-amberwarm-light" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-slatecool-soft/90 sm:text-[15px]">
                  {item.summary}
                </p>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {item.responsibilities.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slatecool-soft/85"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-amberwarm-light"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slatecool-soft"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
