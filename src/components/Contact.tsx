'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { PROFILE } from '@/data/portfolio';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for non-clipboard contexts
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Recruiter / Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Sadha,\n\n${message.trim()}\n\nBest regards,\n${name.trim() || '—'}\n${email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-radial-amber opacity-70" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="section-eyebrow">
            <span className="font-mono text-amberwarm">06</span>
            <span className="h-px w-6 bg-amberwarm/50" />
            Contact
          </span>
          <h2 className="section-heading mt-3">
            Let&apos;s build something meaningful together.
          </h2>
          <p className="section-sub mt-3">
            I am open to full-time Software Developer and Java Full Stack opportunities.
            Reach out directly or send a quick message below.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct details */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-amberwarm/30 bg-amberwarm/10 text-amberwarm-light">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slatecool-muted">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-cream transition-colors hover:text-amberwarm-light sm:text-[15px]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 text-[11px] font-medium text-slatecool-soft transition-colors hover:border-amberwarm/50 hover:text-cream"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={PROFILE.phoneHref}
              className="glass-panel group flex items-center gap-3.5 rounded-3xl p-6 transition-colors hover:border-amberwarm/35"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-amberwarm/30 bg-amberwarm/10 text-amberwarm-light">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slatecool-muted">
                  Phone
                </p>
                <p className="text-sm font-medium text-cream transition-colors group-hover:text-amberwarm-light sm:text-[15px]">
                  {PROFILE.phone}
                </p>
              </div>
            </a>

            <div className="glass-panel flex items-center gap-3.5 rounded-3xl p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-amberwarm/30 bg-amberwarm/10 text-amberwarm-light">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slatecool-muted">
                  Location
                </p>
                <p className="text-sm font-medium text-cream sm:text-[15px]">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-medium text-cream transition-colors hover:border-amberwarm/45 hover:text-amberwarm-light"
              >
                <span className="inline-flex items-center gap-2">
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-medium text-cream transition-colors hover:border-amberwarm/45 hover:text-amberwarm-light"
              >
                <span className="inline-flex items-center gap-2">
                  <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
              </a>
            </div>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="btn-secondary mt-1 w-full justify-center py-3"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </motion.div>

          {/* Message Composer (opens default email client) */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <h3 className="text-lg font-semibold text-cream">Send a quick note</h3>
              <p className="mt-1 text-xs text-slatecool-muted sm:text-[13px]">
                Compose your message below — submitting opens your email client pre-addressed to{' '}
                <span className="text-amberwarm-light">{PROFILE.email}</span>.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slatecool-soft"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#050a0f]/80 px-4 py-3 text-sm text-cream placeholder:text-slatecool-muted/60 focus:border-amberwarm/60 focus:outline-none focus:ring-1 focus:ring-amberwarm/60"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slatecool-soft"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/10 bg-[#050a0f]/80 px-4 py-3 text-sm text-cream placeholder:text-slatecool-muted/60 focus:border-amberwarm/60 focus:outline-none focus:ring-1 focus:ring-amberwarm/60"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slatecool-soft"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or opportunity..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#050a0f]/80 px-4 py-3 text-sm text-cream placeholder:text-slatecool-muted/60 focus:border-amberwarm/60 focus:outline-none focus:ring-1 focus:ring-amberwarm/60"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-[11px] text-slatecool-muted">
                Typically responds within 24 hours.
              </span>
              <button type="submit" className="btn-primary px-6 py-3">
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Compose Email</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
