'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Code2, GraduationCap } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

const HIGHLIGHT_ICONS = [GraduationCap, Award, Briefcase, Code2];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Ambient background accents */}
      <div className="pointer-events-none absolute inset-0 bg-radial-slate" />
      <div className="pointer-events-none absolute right-0 top-12 h-96 w-96 rounded-full bg-amberwarm/[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="section-eyebrow">
            <span className="font-mono text-amberwarm">01</span>
            <span className="h-px w-6 bg-amberwarm/50" />
            About Me
          </span>
          <h2 className="section-heading mt-3">
            Turning complex logic into clean, reliable applications.
          </h2>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Portrait column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="group relative mx-auto max-w-xs lg:max-w-none">
              <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-amberwarm/25 via-transparent to-slatecool/40 opacity-70 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-obsidian-card p-2">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem]">
                  <img
                    src={PROFILE.portraitPath}
                    alt={`${PROFILE.name} — Software Developer`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050a0f]/90 via-[#050a0f]/35 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="text-sm font-semibold text-cream">{PROFILE.name}</p>
                      <p className="font-mono text-[11px] text-amberwarm-light">
                        Bengaluru, India
                      </p>
                    </div>
                    <span className="rounded-full border border-amberwarm/40 bg-[#050a0f]/75 px-2.5 py-1 font-mono text-[10px] text-amberwarm-light backdrop-blur-md">
                      B.E. 2026
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial bio & highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-8 lg:col-span-8"
          >
            <div className="space-y-4 text-[15px] leading-[1.75] text-slatecool-soft/90 sm:text-[16px]">
              {PROFILE.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {PROFILE.aboutHighlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <div
                    key={item.label}
                    className="glass-panel group rounded-2xl p-5 transition-all duration-300 hover:border-amberwarm/35 hover:bg-[#0e1b26]/85"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amberwarm/25 bg-amberwarm/10 text-amberwarm-light transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slatecool-muted">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-cream sm:text-[15px]">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
