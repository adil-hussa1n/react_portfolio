import React, { useState } from 'react';
import { FaGithub, FaLinkedinIn, FaTwitter, FaFacebookF } from 'react-icons/fa';
import {
  FiArrowRight,
  FiCode,
  FiCpu,
  FiDownload,
  FiEye,
  FiLayers,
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
  { label: 'Production SaaS & Web', dot: 'bg-emerald-500' },
  { label: 'Independent AI & ML', dot: 'bg-sky-500' },
  { label: PROFILE.location, dot: 'bg-[#7C4DE8]' },
];

const Home = () => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative hero-bg-glow overflow-x-clip pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-16 xl:pt-32 xl:pb-20"
    >
      {/* Architectural Coordinate Grid Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-architectural"
        aria-hidden="true"
      />

      {/* Subtle Ambient Floating Orbs */}
      <div
        className="pointer-events-none absolute -top-24 left-[12%] w-72 h-72 rounded-full bg-[#7C4DE8]/[0.07] blur-3xl animate-orbit-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-[8%] w-64 h-64 rounded-full bg-sky-400/[0.06] blur-3xl animate-orbit-drift"
        style={{ animationDelay: '-6s' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start lg:items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 hero-enter min-w-0 text-left">
            <p className="ds-pill">
              Full-Stack Engineering &amp; Applied AI
            </p>

            <h1 className="mt-3.5 font-display hero-title font-extrabold text-[#0F172A]">
              <span className="block text-[14.5px] sm:text-[15.5px] font-sans font-semibold tracking-[-0.005em] text-[#475569] mb-1.5">
                Hi, I&apos;m {PROFILE.name}
              </span>
              Building scalable{' '}
              <span className="text-[#7C3AED]">web &amp; AI systems.</span>
            </h1>

            <p className="mt-3.5 text-[15px] sm:text-[16.5px] leading-[1.68] text-[#475569] max-w-[52ch]">
              Software engineer focused on production multi-tenant SaaS
              platforms and modern web applications, alongside independent work
              in machine learning and computer vision.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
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
                download={PROFILE.resumeDownloadName}
                aria-label="Download Adil Hussain's resume PDF"
                className="ds-btn-outline min-h-11 px-5 sm:px-6 text-sm"
              >
                <FiDownload className="w-4 h-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>

            {/* Interactive 2x2 Domain Highlight Tiles (Synced to 3D Stage) */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-[560px]">
              {DOMAIN_HIGHLIGHTS.map(({ label, icon: Icon, slideIndex }) => {
                const isLinked = activeSlideIndex === slideIndex;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveSlideIndex(slideIndex)}
                    onMouseEnter={() => setActiveSlideIndex(slideIndex)}
                    className={`rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 text-left border transition-all duration-200 cursor-pointer ${
                      isLinked
                        ? 'bg-[#FAF9FF] border-[#C4A5FF] shadow-[0_10px_24px_-14px_rgba(124,77,232,0.28)]'
                        : 'bg-white/95 border-slate-200/80 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] hover:border-[#DDCCFF]'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isLinked
                          ? 'bg-[#7C4DE8] border-[#7C4DE8] text-white'
                          : 'bg-[#F7F3FF] border-[#EFE7FF] text-[#7C4DE8]'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-[13px] font-semibold text-[#0F172A] leading-snug">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom 3-Dot Factual Strip & Social Links */}
            <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3 max-w-[560px]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {FACT_DOTS.map((fact) => (
                  <span
                    key={fact.label}
                    className="inline-flex items-center gap-1.5 text-[12px] sm:text-[12.5px] font-medium text-[#334155]"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${fact.dot} shrink-0`}
                      aria-hidden="true"
                    />
                    {fact.label}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-0.5 -ml-2 sm:ml-0">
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
                      className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#475569] hover:text-[#7C4DE8] hover:bg-[#F7F3FF] transition-colors duration-150"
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
