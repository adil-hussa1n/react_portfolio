import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedinIn, FaTwitter, FaFacebookF } from 'react-icons/fa';
import {
  FiArrowLeft,
  FiArrowRight,
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiFileText,
  FiMail,
} from 'react-icons/fi';
import Reveal from './Reveal';
import { applyPageSEO, SEO_DEFAULTS } from '../utils/seo';
import {
  PROFILE,
  SOCIAL_LINKS,
  EXPERIENCE,
  EDUCATION,
  LEADERSHIP,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  twitter: FaTwitter,
  facebook: FaFacebookF,
};

const AboutPage = () => {
  useEffect(() => {
    applyPageSEO(SEO_DEFAULTS.about);
    return () => {
      applyPageSEO(SEO_DEFAULTS.home);
    };
  }, []);

  return (
    <div className="bg-[#060608] hero-spotlight pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
      <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Back Row */}
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <Link
            to="/"
            id="about-back-home-btn"
            aria-label="Back to portfolio homepage"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#A1A6B4] hover:text-white transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </Link>
          <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#6C7282] hidden sm:inline">
            adilhussa1n.online/about
          </span>
        </div>

        {/* Profile Header Card */}
        <div className="ds-card sm:p-8 hero-enter">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4">
              <div className="max-w-[220px] sm:max-w-[260px] md:max-w-full mx-auto rounded-2xl bg-[#12141A] border border-white/[0.10] p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#090A0F]">
                  <img
                    src={PROFILE.portrait}
                    alt="Adil Hussain — Software Engineer at Darun Tech Private Limited"
                    width="768"
                    height="1024"
                    loading="eager"
                    decoding="sync"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.target.src = '/og-image.png';
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-8 space-y-4">
              <p className="ds-pill">Profile &amp; Biography</p>
              <h1 className="font-display section-title font-bold text-[#F4F5F7]">
                Adil <span className="text-[#818CF8]">Hussain</span>{' '}
                <span className="sr-only">(Adil)</span>
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#A5B4FC]">
                {PROFILE.role} at {PROFILE.company}
              </p>
              <p className="text-[15px] sm:text-base leading-[1.72] text-[#A1A6B4] max-w-xl">
                Specializing in scalable enterprise systems and full-stack
                architecture, while independently researching, developing, and
                deploying solutions in machine learning, artificial intelligence,
                and data science.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-btn-primary min-h-11 px-5 text-sm"
                >
                  <FiFileText className="w-4 h-4" aria-hidden="true" />
                  View Resume
                </a>
                <a
                  href={`mailto:${PROFILE.workEmail}`}
                  className="ds-btn-outline min-h-11 px-4 text-sm"
                >
                  <FiMail className="w-4 h-4" aria-hidden="true" />
                  {PROFILE.workEmail}
                </a>
              </div>

              <div className="pt-1 flex items-center gap-1.5">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = SOCIAL_ICONS[item.id];
                  return (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer me"
                      aria-label={`Adil Hussain ${item.label} profile`}
                      className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] inline-flex items-center justify-center text-[#A1A6B4] hover:text-white hover:border-white/[0.22] transition-colors"
                    >
                      <Icon className="w-[16px] h-[16px]" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Professional Biography Card */}
        <Reveal className="ds-card sm:p-8 space-y-4">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F4F5F7]">
            Professional <span className="text-[#818CF8]">Biography</span>
          </h2>
          <div className="space-y-4 text-[15px] sm:text-base leading-[1.75] text-[#A1A6B4] max-w-[70ch]">
            <p>
              Based in {PROFILE.location}, I hold a B.Sc. in Computer Science
              &amp; Engineering from{' '}
              <strong className="font-semibold text-[#F4F5F7]">
                Leading University
              </strong>{' '}
              and work across production full-stack engineering and independent
              applied AI projects.
            </p>
            <p>
              <strong className="font-semibold text-[#F4F5F7]">
                Professionally,
              </strong>{' '}
              I architect and build enterprise multi-tenant systems, POS and
              inventory applications, and real-time community platforms at Darun
              Tech. My production engineering stack encompasses modern React
              (v19), Node.js, Express, MySQL, MongoDB, Laravel, and cloud
              architectures.
            </p>
            <p>
              <strong className="font-semibold text-[#F4F5F7]">
                Independently,
              </strong>{' '}
              I actively research, develop, and deploy solutions in Machine
              Learning, Artificial Intelligence, and Data Science. My
              independent projects include intelligent computer vision systems
              (Hik-AI with YOLO26 &amp; Intel OpenVINO) and explainable
              healthcare ML systems (CardioAI with Scikit-Learn, SHAP &amp;
              FastAPI).
            </p>
            <p>
              Beyond software development, I actively mentor upcoming engineers,
              led university initiatives as former General Secretary of the
              Steering Committee at LUCC (Leading University Computer Club), and
              contribute to open-source technologies.
            </p>
          </div>
        </Reveal>

        {/* Experience & Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal className="ds-card sm:p-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="ds-tile w-10 h-10">
                <FiBriefcase className="w-[18px] h-[18px]" aria-hidden="true" />
              </span>
              <h2 className="font-display text-lg font-semibold text-[#F4F5F7]">
                Experience
              </h2>
            </div>

            <div className="space-y-4">
              {EXPERIENCE.map((item) => (
                <div key={item.id} className="ds-panel">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#6C7282] tabular-nums">
                      {item.period}
                    </span>
                    {item.current && (
                      <span className="ds-badge-emerald">Current Role</span>
                    )}
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#F4F5F7] mt-2">
                    {item.role}
                  </h3>
                  <p className="text-xs font-medium text-[#A5B4FC] mt-0.5">
                    {item.company}
                  </p>
                  <p className="text-sm leading-[1.68] text-[#A1A6B4] mt-2">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.04} className="ds-card sm:p-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="ds-tile w-10 h-10">
                <FiBookOpen className="w-[18px] h-[18px]" aria-hidden="true" />
              </span>
              <h2 className="font-display text-lg font-semibold text-[#F4F5F7]">
                Education &amp; Leadership
              </h2>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((item) => (
                <div key={item.id} className="ds-panel">
                  <p className="font-mono text-xs text-[#6C7282] tabular-nums">
                    {item.period} &middot; {item.location}
                  </p>
                  <h3 className="font-display text-base font-semibold text-[#F4F5F7] mt-2">
                    {item.credential}
                  </h3>
                  <p className="text-xs font-medium text-[#A5B4FC] mt-0.5">
                    {item.institution}
                  </p>
                  <p className="text-sm leading-[1.68] text-[#A1A6B4] mt-2">
                    {item.description}
                  </p>
                </div>
              ))}

              {LEADERSHIP.map((item) => (
                <div key={item.id} className="ds-panel">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#6C7282] tabular-nums">
                    <FiAward className="w-3.5 h-3.5 text-[#818CF8]" aria-hidden="true" />
                    <span>{item.period}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#F4F5F7] mt-2">
                    {item.role}
                  </h3>
                  <p className="text-xs font-medium text-[#A5B4FC] mt-0.5">
                    {item.organization}
                  </p>
                  <p className="text-sm leading-[1.68] text-[#A1A6B4] mt-2">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Technical Competencies Card */}
        <Reveal className="ds-card sm:p-8">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F4F5F7] mb-6">
            Technical <span className="text-[#818CF8]">Competencies</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
            {SKILL_CATEGORIES.map((category, idx) => (
              <div
                key={category.id}
                className="border-t border-white/[0.10] pt-4 space-y-2"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-[15px] font-semibold text-[#F4F5F7]">
                    {category.title}
                  </h3>
                  <span className="font-mono text-[11px] text-[#A5B4FC] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-[14px] leading-[1.68] text-[#A1A6B4]">
                  {category.skills.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* CTA Panel */}
        <Reveal className="rounded-2xl bg-[#0E101A] border border-[#818CF8]/25 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#F4F5F7]">
              Want to build something{' '}
              <span className="text-[#818CF8]">impactful</span> together?
            </h2>
            <p className="mt-1.5 text-[15px] text-[#A1A6B4] max-w-md">
              Open to software engineering roles, scalable SaaS systems, and
              applied AI collaborations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link
              to="/#contact"
              className="ds-btn-primary min-h-11 px-5 text-sm"
            >
              Get In Touch
              <FiArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/#portfolio"
              className="ds-btn-outline min-h-11 px-4 text-sm"
            >
              View Projects
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default AboutPage;
