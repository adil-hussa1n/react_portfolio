import React, { useState } from 'react';
import { FaGithub, FaLinkedinIn, FaTwitter, FaFacebookF } from 'react-icons/fa';
import {
  FiArrowRight,
  FiCode,
  FiCpu,
  FiEye,
  FiFileText,
  FiLayers,
  FiSearch,
} from 'react-icons/fi';
import HeroVisual from './HeroVisual';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';

const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  twitter: FaTwitter,
  facebook: FaFacebookF,
};

const DOMAIN_HIGHLIGHTS = [
  { label: 'Multi-Tenant SaaS Systems', icon: FiLayers, slideIndex: 0 },
  { label: 'Full-Stack Web Architecture', icon: FiCode, slideIndex: 0 },
  { label: 'Applied Machine Learning', icon: FiCpu, slideIndex: 2 },
  { label: 'Computer Vision & Data Science', icon: FiEye, slideIndex: 1 },
];

const FACT_DOTS = [
  { label: 'Production SaaS & Web', dot: 'bg-emerald-400' },
  { label: 'Independent AI & ML', dot: 'bg-sky-400' },
  { label: PROFILE.location, dot: 'bg-[#818CF8]' },
];

const Home = ({ onOpenCommand }) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative hero-spotlight overflow-x-clip pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-32 lg:pb-20 xl:pt-36 xl:pb-24"
    >
      {/* Architectural Grid Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-obsidian"
        aria-hidden="true"
      />

      {/* Ambient Floating Spotlights */}
      <div
        className="pointer-events-none absolute -top-24 left-[14%] w-80 h-80 rounded-full bg-[#6366F1]/[0.14] blur-3xl animate-orbit-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-[10%] w-72 h-72 rounded-full bg-emerald-500/[0.06] blur-3xl animate-orbit-drift"
        style={{ animationDelay: '-6s' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start lg:items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 hero-enter min-w-0 text-left">
            <p className="ds-pill">
              <span
                className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0"
                aria-hidden="true"
              />
              Full-Stack Engineering &amp; Applied AI
            </p>

            <h1 className="mt-4 font-display hero-title font-bold text-[#F4F5F7]">
              <span className="block text-[14.5px] sm:text-[15.5px] font-sans font-medium tracking-[-0.005em] text-[#A1A6B4] mb-2">
                Hi, I&apos;m {PROFILE.name}
              </span>
              Building scalable{' '}
              <span className="text-[#818CF8]">web &amp; AI systems.</span>
            </h1>

            <p className="mt-4 text-[15px] sm:text-[16.5px] leading-[1.7] text-[#A1A6B4] max-w-[52ch]">
              Software engineer focused on production multi-tenant SaaS
              platforms and modern web applications, alongside independent work
              in machine learning and computer vision.
            </p>

            {/* Primary, Secondary & Quick Command Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#portfolio"
                id="hero-work-btn"
                aria-label="View Adil Hussain's selected projects"
                className="ds-btn-primary min-h-11 px-5 sm:px-6 text-sm group"
              >
                View My Work
                <FiArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.resumeUrl}
                id="hero-resume-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Adil Hussain's resume PDF"
                className="ds-btn-outline min-h-11 px-5 text-sm"
              >
                <FiFileText className="w-4 h-4" aria-hidden="true" />
                View Resume
              </a>

              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Quick jump with command palette"
                className="hidden sm:inline-flex items-center gap-1.5 min-h-11 px-3 rounded-xl font-mono text-[11.5px] text-[#A1A6B4] hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
              >
                <FiSearch className="w-3.5 h-3.5" aria-hidden="true" />
                <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.10] text-[#D4D8E3] text-[10.5px]">
                  ⌘K
                </kbd>
              </button>
            </div>

            {/* Interactive 2x2 Obsidian Domain Pillar Tiles */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-[560px]">
              {DOMAIN_HIGHLIGHTS.map(({ label, icon: Icon, slideIndex }) => {
                const isLinked = activeSlideIndex === slideIndex;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveSlideIndex(slideIndex)}
                    onMouseEnter={() => setActiveSlideIndex(slideIndex)}
                    className={`rounded-xl px-3.5 py-2.5 flex items-center gap-3 text-left border transition-all duration-200 cursor-pointer ${
                      isLinked
                        ? 'bg-[#12141A] border-[#818CF8]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_24px_-12px_rgba(129,140,248,0.55)]'
                        : 'bg-[#0C0D11] border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-white/[0.18]'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                        isLinked
                          ? 'bg-[#818CF8]/15 border-[#818CF8]/40 text-[#A5B4FC]'
                          : 'bg-white/[0.04] border-white/[0.08] text-[#A1A6B4]'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`text-[13px] font-medium leading-snug transition-colors ${
                        isLinked ? 'text-white' : 'text-[#D4D8E3]'
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Factual Strip & Social Icon Tiles */}
            <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 max-w-[560px]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {FACT_DOTS.map((fact) => (
                  <span
                    key={fact.label}
                    className="inline-flex items-center gap-2 text-[12px] font-mono text-[#A1A6B4]"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${fact.dot} shrink-0`}
                      aria-hidden="true"
                    />
                    {fact.label}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = SOCIAL_ICONS[item.id];
                  return (
                    <a
                      key={item.id}
                      id={`hero-social-${item.id}`}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer me"
                      aria-label={`Visit Adil Hussain's ${item.label} profile`}
                      className="w-9 h-9 rounded-lg border border-transparent hover:border-white/[0.12] hover:bg-white/[0.06] inline-flex items-center justify-center text-[#A1A6B4] hover:text-white transition-colors duration-150"
                    >
                      <Icon className="w-[15px] h-[15px]" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column — Synced Interactive 3D Project Showcase */}
          <div className="lg:col-span-6 w-full max-w-[600px] mx-auto lg:max-w-none hero-enter-delay">
            <HeroVisual
              activeIndex={activeSlideIndex}
              onSelectSlide={setActiveSlideIndex}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
