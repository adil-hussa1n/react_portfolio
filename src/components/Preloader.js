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
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#060608] hero-spotlight px-4 select-none overflow-hidden"
    >
      {/* Fine Dark Architectural Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-obsidian"
        aria-hidden="true"
      />

      {/* Ambient Indigo Core Glow */}
      <div
        className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-[#6366F1]/[0.14] blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0.95, y: 10, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[440px] w-full rounded-[24px] bg-[#0C0D11]/95 backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_32px_90px_-24px_rgba(0,0,0,0.95)] overflow-hidden"
      >
        {/* Top Window Chrome Bar */}
        <div className="px-5 py-3.5 bg-[#0A0B0F] border-b border-white/[0.08] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            </div>
            <span className="font-mono text-[11px] font-medium text-[#A1A6B4] truncate">
              portfolio.sys &mdash; boot
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] border shrink-0 transition-colors duration-200 ${
              isReady
                ? 'bg-emerald-500/12 text-emerald-300 border-emerald-500/30'
                : 'bg-[#818CF8]/12 text-[#A5B4FC] border-[#818CF8]/30'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isReady ? 'bg-emerald-400' : 'bg-[#818CF8] animate-pulse'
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
            <svg
              viewBox="0 0 96 96"
              className="absolute inset-0 w-full h-full animate-[spin_12s_linear_infinite]"
            >
              <circle
                cx="48"
                cy="48"
                r="45"
                fill="none"
                stroke="#818CF8"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                strokeOpacity="0.45"
              />
            </svg>

            <svg
              viewBox="0 0 96 96"
              className="absolute inset-0 w-full h-full -rotate-90"
            >
              <circle
                cx="48"
                cy="48"
                r={RING_RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="3.2"
              />
              <circle
                cx="48"
                cy="48"
                r={RING_RADIUS}
                fill="none"
                stroke={isReady ? '#34D399' : '#818CF8'}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={ringDashOffset}
                className="transition-[stroke-dashoffset,stroke] duration-150 ease-out"
              />
            </svg>

            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#12141A] border border-white/[0.14] text-[#F4F5F7] font-mono font-bold text-base sm:text-lg tracking-tight flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_28px_-8px_rgba(99,102,241,0.5)]">
              &lt;/&gt;
            </div>
          </div>

          {/* 12-Segment Progress Bar */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.1em] text-[#6C7282]">
                System Initialization
              </span>
              <span className="font-mono text-[14px] font-bold text-[#F4F5F7] tabular-nums">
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
                    className={`h-2 rounded-full transition-all duration-150 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] shadow-[0_0_10px_rgba(129,140,248,0.5)]'
                        : 'bg-white/[0.06] border border-white/[0.05]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[#6C7282] tabular-nums">
              <span>CORE_INIT</span>
              <span>
                STEPS {completedCount}/{BOOT_STEPS.length}
              </span>
              <span className={isReady ? 'text-emerald-400 font-semibold' : ''}>
                {isReady ? 'READY' : 'LOADING'}
              </span>
            </div>
          </div>

          {/* Live Boot Console */}
          <div className="mt-4 sm:mt-5 rounded-2xl bg-[#07080B] border border-white/[0.08] p-3 sm:p-4 font-mono text-[11px] sm:text-[11.5px] space-y-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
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
                        className="text-[#818CF8] font-bold w-3.5 text-center shrink-0"
                        aria-hidden="true"
                      >
                        &gt;
                      </span>
                    )}
                    <span
                      className={`truncate ${
                        isDone ? 'text-[#A1A6B4]' : 'text-[#F4F5F7] font-semibold'
                      }`}
                    >
                      {step}
                    </span>
                    {!isDone && (
                      <span
                        className="inline-block w-1.5 h-3.5 bg-[#818CF8] animate-pulse shrink-0"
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
