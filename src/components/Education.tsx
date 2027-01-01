'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '@/data/portfolio';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="section-eyebrow">
            <span className="font-mono text-amberwarm">05</span>
            <span className="h-px w-6 bg-amberwarm/50" />
            Education
          </span>
          <h2 className="section-heading mt-3">Academic background.</h2>
          <p className="section-sub mt-3">
            Consistent academic performance grounded in computer science fundamentals.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {EDUCATION.map((item, idx) => (
            <motion.article
              key={item.degree}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`glass-panel relative flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amberwarm/40 ${
                item.highlight ? 'border-amberwarm/30 bg-[#0e1b26]/75' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${
                      item.highlight
                        ? 'border-amberwarm/40 bg-amberwarm/15 text-amberwarm-light'
                        : 'border-white/10 bg-white/[0.04] text-slatecool-soft'
                    }`}
                  >
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slatecool-muted">
                    {item.duration}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-cream">
                  {item.degree}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slatecool-soft/85">
                  {item.institution}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-slatecool-muted">
                  <MapPin className="h-3.5 w-3.5 text-amberwarm-light" aria-hidden="true" />
                  {item.location}
                </span>
                <span className="rounded-full border border-amberwarm/30 bg-amberwarm/10 px-3 py-1 font-mono text-xs font-medium text-amberwarm-light">
                  {item.score}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
