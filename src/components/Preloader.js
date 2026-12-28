import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';

const BOOT_STEPS = [
  'Initializing portfolio runtime',
  'Loading design tokens & fonts',
  'Mounting project modules',
  'Verifying assets & routes',
  'System ready',
];

const TOTAL_SEGMENTS = 12;
const RING_RADIUS = 40;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const Preloader = ({ onComplete, forceShow = false }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      !forceShow &&
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      if (onComplete) onComplete();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(prev + 4, 100);
      });
    }, 42);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete, forceShow]);

  useEffect(() => {
    if (progress < 100) return undefined;

    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 200);

    return () => clearTimeout(timer);
  }, [progress, onComplete]);

  const isReady = progress === 100;
  const activeSegments = Math.round((progress / 100) * TOTAL_SEGMENTS);
  const currentStep = Math.min(
    Math.floor((progress / 100) * BOOT_STEPS.length),
    BOOT_STEPS.length - 1
  );
  const completedCount = isReady ? BOOT_STEPS.length : currentStep;
  const ringDashOffset = RING_CIRCUMFERENCE * (1 - progress / 100);

  return (
    <motion.div
      id="site-preloader"
      role="status"
      aria-live="polite"
      aria-label="Loading Adil Hussain portfolio"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-white hero-bg-glow px-4 select-none overflow-hidden"
    >
      {/* Subtle Architectural Dot Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        aria-hidden="true"
      />

      {/* Ambient Violet Glow Behind Window */}
      <div
        className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-[#7C4DE8]/[0.12] blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0.95, y: 10, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[450px] w-full rounded-[24px] bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_32px_80px_-28px_rgba(124,77,232,0.28)] overflow-hidden"
      >
        {/* Top Window Chrome Bar */}
        <div className="px-5 py-3.5 bg-[#FAF9FF] border-b border-slate-200/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/85" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
            </div>
            <span className="font-mono text-[11px] font-medium text-[#64748B] truncate">
              portfolio.sys &mdash; boot
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] border shrink-0 transition-colors duration-200 ${
              isReady
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                : 'bg-[#F7F3FF] text-[#6938D6] border-[#EFE7FF]'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isReady ? 'bg-emerald-500' : 'bg-[#7C4DE8] animate-pulse'
              }`}
              aria-hidden="true"
            />
            {isReady ? 'ONLINE' : 'BOOTING'}
          </span>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6">
          {/* Animated Orbital </> System Core */}
          <div
            className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-5 flex items-center justify-center"
            aria-hidden="true"
          >
            {/* Slow Rotating Dashed Orbit Ring */}
            <svg
              viewBox="0 0 96 96"
              className="absolute inset-0 w-full h-full animate-[spin_12s_linear_infinite]"
            >
              <circle
                cx="48"
                cy="48"
                r="45"
                fill="none"
                stroke="#C4A5FF"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                strokeOpacity="0.8"
              />
            </svg>

            {/* Progress Arc Ring */}
            <svg
              viewBox="0 0 96 96"
              className="absolute inset-0 w-full h-full -rotate-90"
            >
              <circle
                cx="48"
                cy="48"
                r={RING_RADIUS}
                fill="none"
                stroke="#EFE7FF"
                strokeWidth="3.5"
              />
              <circle
                cx="48"
                cy="48"
                r={RING_RADIUS}
                fill="none"
                stroke={isReady ? '#10B981' : '#7C4DE8'}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={ringDashOffset}
                className="transition-[stroke-dashoffset,stroke] duration-150 ease-out"
              />
            </svg>

            {/* Inner Glowing Code Core */}
            <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7C4DE8] to-[#6938D6] text-white font-mono font-bold text-lg tracking-tight flex items-center justify-center shadow-[0_14px_30px_-8px_rgba(124,77,232,0.58)]">
              &lt;/&gt;
            </div>
          </div>

          {/* 12-Segment Gradient Progress Bar */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                System Initialization
              </span>
              <span className="font-mono text-[14px] font-bold text-[#6938D6] tabular-nums">
                {progress}%
              </span>
            </div>

            <div
              className="grid grid-cols-12 gap-1.5 mt-2.5"
              aria-hidden="true"
            >
              {Array.from({ length: TOTAL_SEGMENTS }).map((_, i) => {
                const isActive = i < activeSegments;
                return (
                  <span
                    key={i}
                    className={`h-2.5 rounded-full transition-all duration-150 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#7C4DE8] to-[#915EFF] shadow-[0_2px_10px_rgba(124,77,232,0.38)]'
                        : 'bg-[#F3EEFF] border border-[#EFE7FF]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[#64748B] tabular-nums">
              <span>CORE_INIT</span>
              <span>
                STEPS {completedCount}/{BOOT_STEPS.length}
              </span>
              <span className={isReady ? 'text-emerald-600 font-semibold' : ''}>
                {isReady ? 'READY' : 'LOADING'}
              </span>
            </div>
          </div>

          {/* High-Contrast Dark Midnight-Indigo Boot Terminal */}
          <div className="mt-4 sm:mt-5 rounded-2xl bg-[#0E0D22] border border-[#7C4DE8]/25 p-3 sm:p-4 font-mono text-[11px] sm:text-[11.5px] space-y-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            {BOOT_STEPS.slice(0, currentStep + 1).map((step, idx) => {
              const isDone = idx < currentStep || isReady;
              return (
                <div
                  key={step}
                  className="flex items-center justify-between gap-2 leading-snug"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {isDone ? (
                      <FiCheck
                        className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="text-[#A87BFF] font-bold w-3.5 text-center shrink-0"
                        aria-hidden="true"
                      >
                        &gt;
                      </span>
                    )}
                    <span
                      className={`truncate ${
                        isDone
                          ? 'text-slate-300'
                          : 'text-white font-semibold'
                      }`}
                    >
                      {step}
                    </span>
                    {!isDone && (
                      <span
                        className="inline-block w-1.5 h-3.5 bg-[#915EFF] animate-pulse shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {isDone && (
                    <span className="text-[10.5px] font-semibold text-emerald-400 shrink-0">
                      [OK]
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Preloader;
