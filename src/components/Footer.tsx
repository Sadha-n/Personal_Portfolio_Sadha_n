'use client';

import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#04080c]">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-cream"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amberwarm/40 bg-amberwarm/10 font-mono text-xs font-semibold text-amberwarm-light">
                {PROFILE.initials}
              </span>
              <span className="text-sm font-semibold tracking-tight">
                {PROFILE.name}
              </span>
            </a>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-slatecool-muted">
              Software Developer &amp; Java Full Stack Developer based in Bengaluru, India.
            </p>
          </div>

          <nav
            className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slatecool-muted"
            aria-label="Footer navigation"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-amberwarm-light"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slatecool-soft transition-colors hover:border-amberwarm/45 hover:text-amberwarm-light"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slatecool-soft transition-colors hover:border-amberwarm/45 hover:text-amberwarm-light"
            >
              <FaLinkedinIn className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slatecool-soft transition-colors hover:border-amberwarm/45 hover:text-amberwarm-light"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-amberwarm/30 bg-amberwarm/10 text-amberwarm-light transition-colors hover:bg-amberwarm hover:text-[#050a0f]"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-[11px] text-slatecool-muted sm:flex-row sm:items-center">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slatecool-muted/80">
            Java Full Stack · Bengaluru
          </p>
        </div>
      </div>
    </footer>
  );
}
