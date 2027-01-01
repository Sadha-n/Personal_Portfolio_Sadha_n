'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { FRAME_COUNT, PROFILE, getFramePath } from '@/data/portfolio';

const CORE_STACK_PILLS = [
  'Java',
  'Spring Boot',
  'Hibernate',
  'React.js',
  'Tailwind CSS',
  'MySQL',
  'REST APIs',
];

function drawCoverFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const viewRatio = width / height;
  const isDesktop = width >= 900;

  // Slight overscale keeps the frame cinematic and moves extreme corner artifacts out of view
  const overscale = isDesktop ? 1.1 : 1.06;

  let drawW: number;
  let drawH: number;

  if (viewRatio > imgRatio) {
    drawW = width * overscale;
    drawH = drawW / imgRatio;
  } else {
    drawH = height * overscale;
    drawW = drawH * imgRatio;
  }

  // On desktop shift portrait slightly right to create generous editorial copy space on the left
  const anchorX = isDesktop ? 0.56 : 0.5;
  const anchorY = 0.24;

  const extraX = drawW - width;
  const extraY = drawH - height;

  let offsetX = -extraX * anchorX + (isDesktop ? width * 0.08 : 0);
  const offsetY = -extraY * anchorY;

  // Clamp horizontal offset so the image always covers the canvas cleanly
  const minX = width - drawW;
  const maxX = 0;
  offsetX = Math.max(minX, Math.min(maxX, offsetX));

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

export default function CinematicCanvasHero() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<Array<HTMLImageElement | null>>(
    new Array(FRAME_COUNT).fill(null)
  );
  const currentFrameRef = useRef(0);
  const frameLabelRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.35,
  });

  // Storytelling beats tied directly to scroll progress
  const beat1Opacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
  const beat1Y = useTransform(scrollYProgress, [0, 0.3], [0, -36]);

  const beat2Opacity = useTransform(
    scrollYProgress,
    [0.29, 0.38, 0.56, 0.65],
    [0, 1, 1, 0]
  );
  const beat2Y = useTransform(scrollYProgress, [0.29, 0.38, 0.65], [32, 0, -32]);

  const beat3Opacity = useTransform(
    scrollYProgress,
    [0.64, 0.74, 0.9, 0.98],
    [0, 1, 1, 0.85]
  );
  const beat3Y = useTransform(scrollYProgress, [0.64, 0.74, 0.98], [32, 0, -16]);

  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const frameBarScaleX = useTransform(smoothProgress, [0, 1], [0.02, 1]);

  const findNearestLoadedImage = useCallback((targetIndex: number) => {
    const imgs = imagesRef.current;
    if (imgs[targetIndex]?.complete && imgs[targetIndex]!.naturalWidth > 0) {
      return imgs[targetIndex];
    }
    for (let offset = 1; offset < FRAME_COUNT; offset += 1) {
      const prev = targetIndex - offset;
      if (prev >= 0 && imgs[prev]?.complete && imgs[prev]!.naturalWidth > 0) {
        return imgs[prev];
      }
      const next = targetIndex + offset;
      if (
        next < FRAME_COUNT &&
        imgs[next]?.complete &&
        imgs[next]!.naturalWidth > 0
      ) {
        return imgs[next];
      }
    }
    return null;
  }, []);

  const renderFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = findNearestLoadedImage(frameIndex);
      if (!img) return;

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawCoverFrame(ctx, img, width, height);

      if (frameLabelRef.current) {
        frameLabelRef.current.textContent = `${String(frameIndex + 1).padStart(
          2,
          '0'
        )} / ${FRAME_COUNT}`;
      }
    },
    [findNearestLoadedImage]
  );

  // Progressive preload of all 60 WebP frames
  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;

    const loadSingleFrame = (index: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = getFramePath(index);
        img.onload = () => {
          if (cancelled) {
            resolve();
            return;
          }
          imagesRef.current[index] = img;
          loadedCount += 1;
          setLoadProgress(Math.round((loadedCount / FRAME_COUNT) * 100));

          if (index === 0) {
            setFirstFrameReady(true);
            renderFrame(0);
          } else if (index === currentFrameRef.current) {
            renderFrame(index);
          }
          resolve();
        };
        img.onerror = () => {
          loadedCount += 1;
          if (!cancelled) {
            setLoadProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
          }
          resolve();
        };
      });

    const preloadSequence = async () => {
      // Load frame 0 first for instant hero reveal
      await loadSingleFrame(0);

      if (shouldReduceMotion || cancelled) return;

      // Then load remaining frames in small batches to keep network & decode smooth
      const batchSize = 8;
      const remaining = Array.from({ length: FRAME_COUNT - 1 }, (_, i) => i + 1);
      for (let i = 0; i < remaining.length; i += batchSize) {
        if (cancelled) break;
        const batch = remaining.slice(i, i + batchSize);
        await Promise.all(batch.map((idx) => loadSingleFrame(idx)));
      }
    };

    preloadSequence();

    return () => {
      cancelled = true;
    };
  }, [renderFrame, shouldReduceMotion]);

  // Sync scroll progress to canvas frame draws via RAF
  useEffect(() => {
    if (shouldReduceMotion) {
      renderFrame(0);
      return;
    }

    const unsubscribe = smoothProgress.on('change', (latest) => {
      const clamped = Math.max(0, Math.min(1, latest));
      const frameIndex = Math.round(clamped * (FRAME_COUNT - 1));
      if (frameIndex === currentFrameRef.current) return;
      currentFrameRef.current = frameIndex;

      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        renderFrame(frameIndex);
      });
    });

    const handleResize = () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        renderFrame(currentFrameRef.current);
      });
    };

    window.addEventListener('resize', handleResize);
    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [smoothProgress, renderFrame, shouldReduceMotion]);

  // Accessible static layout when user prefers reduced motion
  if (shouldReduceMotion) {
    return (
      <section
        id="home"
        className="relative flex min-h-[92svh] items-center overflow-hidden bg-obsidian pt-24"
      >
        <img
          src={getFramePath(0)}
          alt={`${PROFILE.name} portrait`}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[60%_22%] opacity-75"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/30" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8">
          <HeroBeatOneContent />
        </div>
      </section>
    );
  }

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[285vh] bg-obsidian sm:h-[310vh]"
      aria-label="Cinematic introduction"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-obsidian">
        {/* Instant base image before canvas draws */}
        <img
          src={getFramePath(0)}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full scale-[1.06] object-cover object-[60%_24%] transition-opacity duration-500 ${
            firstFrameReady ? 'opacity-0' : 'opacity-90'
          }`}
        />

        {/* HTML5 Canvas for 60-frame scroll-scrubbed animation */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-label="Cinematic portrait sequence of Sadha N"
        />

        {/* Atmospheric gradients & edge vignette blending frame into page */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050a0f]/95 via-[#050a0f]/60 to-[#050a0f]/15 lg:via-[#050a0f]/45 lg:to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050a0f] via-transparent to-[#050a0f]/65" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_75%_35%,rgba(229,145,75,0.08),transparent_70%)]" />
        <div className="pointer-events-none noise-overlay absolute inset-0" />

        {/* Corner mask ensures subtle bottom-right frame blend */}
        <div className="pointer-events-none absolute bottom-0 right-0 h-44 w-64 bg-gradient-to-tl from-[#050a0f] via-[#050a0f]/75 to-transparent" />

        {/* Typographic Storytelling Layers */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl items-center px-6 pt-16 sm:px-8">
          <div className="relative w-full max-w-2xl">
            {/* Beat 1: Opening Identity */}
            <motion.div
              style={{ opacity: beat1Opacity, y: beat1Y }}
              className="will-change-transform"
            >
              <HeroBeatOneContent />
            </motion.div>

            {/* Beat 2: Engineering Impact */}
            <motion.div
              style={{ opacity: beat2Opacity, y: beat2Y }}
              className="pointer-events-none absolute inset-0 flex flex-col justify-center will-change-transform"
              aria-hidden="true"
            >
              <span className="section-eyebrow mb-4">
                <span className="h-px w-8 bg-amberwarm/70" />
                Engineering Focus
              </span>
              <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-cream sm:text-5xl">
                Building reliable{' '}
                <span className="bg-gradient-to-r from-amberwarm-light via-amberwarm to-orange-300 bg-clip-text text-transparent">
                  Java backends
                </span>{' '}
                and crisp web interfaces.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slatecool-soft/90 sm:text-base">
                From normalized MySQL schemas and DAO persistence to Spring Boot services,
                Java Servlets, REST APIs, and responsive React.js frontends.
              </p>

              <div className="mt-8 grid max-w-lg grid-cols-3 gap-3 sm:gap-4">
                <div className="glass-panel rounded-2xl p-3.5 sm:p-4">
                  <div className="font-mono text-xl font-semibold text-amberwarm-light sm:text-2xl">
                    8.88
                  </div>
                  <div className="mt-0.5 text-[11px] text-slatecool-muted sm:text-xs">
                    B.E. CSE CGPA
                  </div>
                </div>
                <div className="glass-panel rounded-2xl p-3.5 sm:p-4">
                  <div className="font-mono text-xl font-semibold text-cream sm:text-2xl">
                    2026
                  </div>
                  <div className="mt-0.5 text-[11px] text-slatecool-muted sm:text-xs">
                    Graduate Cohort
                  </div>
                </div>
                <div className="glass-panel rounded-2xl p-3.5 sm:p-4">
                  <div className="font-mono text-xl font-semibold text-cream sm:text-2xl">
                    TAP
                  </div>
                  <div className="mt-0.5 text-[11px] text-slatecool-muted sm:text-xs">
                    Software Intern
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Beat 3: Craft & Stack Bridge */}
            <motion.div
              style={{ opacity: beat3Opacity, y: beat3Y }}
              className="pointer-events-none absolute inset-0 flex flex-col justify-center will-change-transform"
              aria-hidden="true"
            >
              <span className="section-eyebrow mb-4">
                <span className="h-px w-8 bg-amberwarm/70" />
                Architecture &amp; Craft
              </span>
              <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-cream sm:text-5xl">
                Clean MVC structure.
                <br />
                Thoughtful user flows.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slatecool-soft/90 sm:text-base">
                Every project is engineered with clear separation of concerns, maintainable
                DAO layers, and polished interfaces built for real users.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {CORE_STACK_PILLS.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-xs text-cream backdrop-blur-md"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Cinematic Bar: Scroll Cue + Sequence Indicator */}
        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 mx-auto flex max-w-6xl items-end justify-between px-6 sm:bottom-8 sm:px-8">
          <motion.div
            style={{ opacity: scrollCueOpacity }}
            className="flex items-center gap-3 text-slatecool-soft/80"
          >
            <div className="flex h-9 w-6 items-start justify-center rounded-full border border-white/20 p-1.5 backdrop-blur-sm">
              <span className="h-2 w-1 animate-scroll-cue rounded-full bg-amberwarm-light" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amberwarm-light">
                Scroll to explore
              </span>
              <span className="text-[11px] text-slatecool-muted">
                Interactive portrait sequence
              </span>
            </div>
          </motion.div>

          <div className="flex items-center gap-3">
            {loadProgress < 100 && (
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-slatecool-muted sm:inline">
                Frames {loadProgress}%
              </span>
            )}
            <div className="hidden h-px w-20 overflow-hidden bg-white/15 sm:block">
              <motion.div
                style={{ scaleX: frameBarScaleX, transformOrigin: '0% 50%' }}
                className="h-full w-full bg-gradient-to-r from-amberwarm to-amberwarm-light"
              />
            </div>
            <span
              ref={frameLabelRef}
              className="font-mono text-[11px] tracking-[0.14em] text-slatecool-soft/85"
            >
              01 / {FRAME_COUNT}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroBeatOneContent() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs text-slatecool-soft backdrop-blur-md"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amberwarm opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-amberwarm-light" />
        </span>
        <span>{PROFILE.availability}</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="text-[3.1rem] font-semibold leading-[1.02] tracking-[-0.04em] text-cream sm:text-[4.4rem] lg:text-[5rem]"
      >
        {PROFILE.name}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="mt-3 text-xl font-medium tracking-[-0.02em] sm:text-2xl"
      >
        <span className="text-cream/90">{PROFILE.title}</span>
        <span className="mx-2.5 text-amberwarm/70">·</span>
        <span className="bg-gradient-to-r from-amberwarm-light to-amberwarm bg-clip-text text-transparent">
          {PROFILE.roleLine}
        </span>
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 max-w-xl text-[15px] leading-relaxed text-slatecool-soft/85 sm:text-base"
      >
        {PROFILE.heroIntro}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 flex flex-wrap items-center gap-3.5"
      >
        <a href="#projects" className="btn-primary">
          <span>View Projects</span>
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={PROFILE.resumePath}
          download={PROFILE.resumeFileName}
          className="btn-secondary"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download Resume</span>
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 flex flex-wrap items-center gap-5 text-xs text-slatecool-muted"
      >
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-amberwarm-light" aria-hidden="true" />
          {PROFILE.location}
        </span>
        <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
        <div className="flex items-center gap-4">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slatecool-soft transition-colors hover:text-amberwarm-light"
          >
            <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slatecool-soft transition-colors hover:text-amberwarm-light"
          >
            <FaLinkedinIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}
