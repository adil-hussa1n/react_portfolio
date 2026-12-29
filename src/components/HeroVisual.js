import React, { useState, useCallback, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { PROJECTS } from '../data/portfolioData';

const findProject = (id) => PROJECTS.find((p) => p.id === id) || PROJECTS[0];

const SHOWCASE_SLIDES = [
  {
    id: 'saas',
    label: 'SaaS',
    domain: 'indoor.daruntech.com',
    primary: findProject(1),
    title: 'Indoor Management System',
    stack: 'React 19 · Node.js · MySQL · Socket.io',
  },
  {
    id: 'vision',
    label: 'AI Vision',
    domain: 'github.com/adil-hussa1n/Hik-Ai',
    primary: findProject(4),
    title: 'Hik-AI Surveillance',
    stack: 'YOLO26 · Intel OpenVINO · FastAPI',
  },
  {
    id: 'ml',
    label: 'ML',
    domain: 'heart-disease-ai-production.up.railway.app',
    primary: findProject(3),
    title: 'CardioAI Explainer',
    stack: 'Scikit-Learn · SHAP · Streamlit · Docker',
  },
];

const STACK_CHIPS = [
  'React 19 & Next.js',
  'Node.js & Laravel',
  'Python & FastAPI',
  'MySQL & MongoDB',
  'YOLO26 & OpenVINO',
  'Docker & AWS',
];

const SIGNAL_BARS = [
  { color: 'bg-[#818CF8]', delay: '0s', height: 'h-3' },
  { color: 'bg-sky-400', delay: '0.2s', height: 'h-4' },
  { color: 'bg-emerald-400', delay: '0.4s', height: 'h-2.5' },
  { color: 'bg-[#A5B4FC]', delay: '0.6s', height: 'h-3.5' },
];

const HeroVisual = ({ activeIndex: controlledIndex, onSelectSlide }) => {
  const [internalIndex, setInternalIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [sheenPos, setSheenPos] = useState({ x: 50, y: 40 });

  const activeIndex =
    typeof controlledIndex === 'number' ? controlledIndex : internalIndex;

  const setActive = useCallback(
    (idx) => {
      if (onSelectSlide) {
        onSelectSlide(idx);
      } else {
        setInternalIndex(idx);
      }
    },
    [onSelectSlide]
  );

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return undefined;
    const timer = setInterval(() => {
      setActive((activeIndex + 1) % SHOWCASE_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isPaused, activeIndex, setActive]);

  const handlePointerMove = useCallback(
    (e) => {
      if (prefersReducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      rawRotateX.set((0.5 - py) * 8);
      rawRotateY.set((px - 0.5) * 10);
      setSheenPos({ x: Math.round(px * 100), y: Math.round(py * 100) });
    },
    [prefersReducedMotion, rawRotateX, rawRotateY]
  );

  const handlePointerLeave = useCallback(() => {
    setIsPaused(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    setSheenPos({ x: 50, y: 40 });
  }, [rawRotateX, rawRotateY]);

  const activeSlide = SHOWCASE_SLIDES[activeIndex];

  return (
    <div
      className="rounded-[22px] bg-[#0C0D11] border border-white/[0.10] p-2.5 sm:p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_32px_80px_-28px_rgba(0,0,0,0.95)]"
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={handlePointerLeave}
    >
      {/* Top Frame Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1.5 pb-2.5 sm:pb-3">
        <span className="text-[12px] sm:text-[12.5px] font-display font-semibold text-[#F4F5F7]">
          Featured Work &middot; Live Preview
        </span>

        <div
          className="inline-flex items-center gap-1"
          role="tablist"
          aria-label="Preview flagship projects"
        >
          {SHOWCASE_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActive(idx)}
                className={`rounded-full px-2.5 py-1 font-mono text-[10.5px] font-medium transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#F4F5F7] text-[#060608] shadow-sm'
                    : 'bg-white/[0.04] text-[#A1A6B4] border border-white/[0.08] hover:text-white hover:bg-white/[0.09]'
                }`}
              >
                {slide.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive 3D Perspective Stage */}
      <div
        style={{ perspective: '1100px' }}
        onPointerMove={handlePointerMove}
        className="w-full"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { rotateX, rotateY, transformStyle: 'preserve-3d' }
          }
          className="rounded-[16px] overflow-hidden bg-[#07080C] border border-white/[0.09] flex flex-col will-change-transform"
        >
          {/* Upper Stage — Screenshot Never Overlapped */}
          <div className="relative p-3 sm:p-4 lg:p-5 flex items-center justify-center overflow-hidden">
            {/* Radial Indigo Studio Glow */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(ellipse 68% 60% at 52% 42%, rgba(99,102,241,0.22) 0%, rgba(255,255,255,0.03) 48%, rgba(7,8,12,0) 78%)',
              }}
              aria-hidden="true"
            />

            {/* Cursor-Tracking Specular Glass Sheen */}
            <div
              className="pointer-events-none absolute inset-0 transition-[background] duration-150"
              style={{
                background: `radial-gradient(300px circle at ${sheenPos.x}% ${sheenPos.y}%, rgba(255,255,255,0.10), transparent 65%)`,
              }}
              aria-hidden="true"
            />

            {/* Subtle Architectural Grid */}
            <div
              className="pointer-events-none absolute inset-0 opacity-30 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:28px_28px]"
              aria-hidden="true"
            />

            {/* Subtle 3D Glass Depth Frame Behind Active Window */}
            <div
              className="pointer-events-none absolute inset-x-7 top-3 bottom-5 rounded-xl border border-white/[0.08] bg-white/[0.03] -rotate-2"
              aria-hidden="true"
            />

            {/* Front Floating Browser Window */}
            <motion.div
              key={activeSlide.id}
              initial={false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="animate-float-slow relative z-10 w-full rounded-xl overflow-hidden border border-white/[0.16] bg-[#12141A] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.85)]"
            >
              {/* Mini Browser Chrome Bar */}
              <div className="px-3 py-2 bg-[#161922] border-b border-white/[0.08] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                  <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400/85" />
                </div>
                <span className="font-mono text-[9.5px] sm:text-[10px] text-[#A1A6B4] truncate">
                  {activeSlide.domain}
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"
                  aria-hidden="true"
                />
              </div>

              {/* Project Screenshot */}
              <div className="aspect-[16/9] w-full bg-[#090A0F] overflow-hidden">
                <img
                  src={activeSlide.primary.src}
                  alt={`${activeSlide.primary.title} live preview screenshot`}
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>
          </div>

          {/* Animated Auto-Play Progress Rail */}
          <div className="h-[2px] w-full bg-white/[0.07] overflow-hidden" aria-hidden="true">
            {!prefersReducedMotion && (
              <div
                key={activeSlide.id}
                className="h-full w-full bg-gradient-to-r from-[#6366F1] via-[#818CF8] to-[#F4F5F7] animate-progress-sweep"
                style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
              />
            )}
          </div>

          {/* Integrated Bottom HUD Footer */}
          <div className="relative z-10 bg-[#0A0B0F] px-3 sm:px-3.5 py-2.5 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="hidden sm:flex items-end gap-0.5 h-4 shrink-0"
                aria-hidden="true"
              >
                {SIGNAL_BARS.map((bar, idx) => (
                  <span
                    key={idx}
                    className={`w-1 rounded-full ${bar.height} ${bar.color} animate-signal-bar`}
                    style={{ animationDelay: bar.delay }}
                  />
                ))}
              </div>
              <div className="min-w-0">
                <p className="text-[11.5px] sm:text-[12px] font-semibold text-[#F4F5F7] leading-tight truncate">
                  {activeSlide.title}
                </p>
                <p className="font-mono text-[9.5px] text-[#A1A6B4] mt-0.5 leading-tight truncate">
                  {activeSlide.stack}
                </p>
              </div>
            </div>

            <a
              href="#portfolio"
              className="inline-flex items-center gap-1 rounded-lg bg-[#F4F5F7] hover:bg-white px-2.5 py-1.5 text-[10.5px] font-mono font-semibold text-[#060608] shrink-0 transition-colors"
            >
              View all {PROJECTS.length}
              <FiArrowRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Verified Stack Chips */}
      <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2">
        {STACK_CHIPS.map((label) => (
          <div
            key={label}
            className="rounded-full bg-[#12141A] border border-white/[0.08] px-2.5 py-1.5 flex items-center justify-center gap-1.5 text-[11px] sm:text-[11.5px] font-medium text-[#D4D8E3] hover:border-white/[0.18] hover:text-white transition-colors"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#818CF8] shrink-0"
              aria-hidden="true"
            />
            <span className="truncate">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroVisual;
