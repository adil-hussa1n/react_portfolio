import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiAward, FiCpu, FiLayers } from 'react-icons/fi';
import Reveal from './Reveal';
import { PROFILE } from '../data/portfolioData';

const QUICK_FACTS = [
  { label: 'Role', value: PROFILE.role },
  { label: 'Company', value: PROFILE.company },
  { label: 'Education', value: 'B.Sc. CSE, Leading University' },
  { label: 'Location', value: PROFILE.location },
];

const PROD_TAGS = ['React 19', 'Node.js', 'MySQL', 'Laravel'];
const AI_TAGS = ['YOLO26', 'OpenVINO', 'SHAP', 'FastAPI'];

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FAF9FF] border-t border-slate-200/75 py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 sm:mb-12">
          <p className="ds-pill">About</p>
          <h2
            id="about-heading"
            className="font-display section-title font-extrabold text-[#0F172A] mt-3.5"
          >
            About <span className="text-[#7C3AED]">Me</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Left Column — Elevated Dossier Card */}
          <Reveal className="lg:col-span-4 h-full">
            <div className="ds-card h-full flex flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <span
                    className="w-1.5 h-5 rounded-full bg-[#7C4DE8]"
                    aria-hidden="true"
                  />
                  <span className="font-display text-sm font-bold text-[#0F172A] tracking-tight">
                    Quick Profile
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-6 border-t border-slate-200/80">
                  {QUICK_FACTS.map((fact) => (
                    <div
                      key={fact.label}
                      className="py-3.5 border-b border-slate-200/80 flex flex-col gap-1"
                    >
                      <dt className="ds-label">{fact.label}</dt>
                      <dd className="text-[14.5px] font-semibold text-[#0F172A]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pt-5">
                <Link
                  to="/about"
                  id="about-full-biography-btn"
                  aria-label="Read Adil Hussain's full biography, background, and credentials"
                  className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#6938D6] hover:text-[#552BB0] hover:underline transition-colors group"
                >
                  Read full biography &amp; credentials
                  <FiArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right Column — High-Contrast Bento Showcase */}
          <Reveal delay={0.05} className="lg:col-span-8 flex flex-col gap-5">
            {/* Lead Editorial Card */}
            <div className="rounded-2xl bg-white border border-slate-200/85 border-l-[3px] border-l-[#7C4DE8] p-5 sm:p-7 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)]">
              <p className="font-display text-lg sm:text-[22px] leading-[1.48] tracking-[-0.015em] text-[#0F172A] font-semibold">
                I focus on building reliable, maintainable software &mdash; from
                multi-tenant commercial platforms running in production to
                independent machine learning tools.
              </p>
            </div>

            {/* Asymmetric Contrast Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
              {/* 01 — Crisp White Bento Card */}
              <div className="ds-card card-elevate flex flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="ds-tile w-10 h-10">
                      <FiLayers className="w-[18px] h-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#6938D6]">
                      01 &middot; Production
                    </span>
                  </div>

                  <h3 className="font-display text-[17px] font-bold text-[#0F172A]">
                    Production Software
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#475569]">
                    <strong className="font-semibold text-[#0F172A]">
                      Professionally,
                    </strong>{' '}
                    I architect full-stack applications &mdash; multi-tenant SaaS
                    platforms, POS &amp; inventory systems, and real-time
                    community portals backed by clean RESTful APIs.
                  </p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {PROD_TAGS.map((tag) => (
                    <li
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md bg-[#F7F3FF] border border-[#EFE7FF] font-mono text-[11.5px] font-medium text-[#6938D6]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 02 — Signature Midnight-Indigo Accent Bento Card */}
              <div className="relative overflow-hidden rounded-2xl bg-[#0E0D22] border border-[#7C4DE8]/30 p-5 sm:p-6 text-white shadow-[0_20px_50px_-24px_rgba(15,23,42,0.45)] flex flex-col justify-between transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
                <div
                  className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#7C4DE8]/25 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="w-10 h-10 rounded-xl bg-[#7C4DE8]/25 border border-[#A87BFF]/40 text-[#C4A5FF] flex items-center justify-center shrink-0">
                      <FiCpu className="w-[18px] h-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#C4A5FF]">
                      02 &middot; Independent
                    </span>
                  </div>

                  <h3 className="font-display text-[17px] font-bold text-white">
                    Independent AI &amp; ML
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-slate-300">
                    <strong className="font-semibold text-white">
                      Independently,
                    </strong>{' '}
                    I research and deploy applied machine learning &amp; data
                    science systems &mdash; including{' '}
                    <span className="font-semibold text-white">Hik-AI</span>{' '}
                    (computer vision) and{' '}
                    <span className="font-semibold text-white">CardioAI</span>{' '}
                    (explainable clinical modeling).
                  </p>
                </div>

                <ul className="relative z-10 mt-5 flex flex-wrap gap-1.5">
                  {AI_TAGS.map((tag) => (
                    <li
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md bg-white/10 border border-white/15 font-mono text-[11.5px] font-medium text-[#DDCCFF]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Leadership & Mentorship Strip */}
            <div className="rounded-2xl bg-white border border-slate-200/85 p-4 sm:px-6 sm:py-4 flex items-start sm:items-center gap-4 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)]">
              <span className="ds-tile w-10 h-10 mt-0.5 sm:mt-0">
                <FiAward className="w-[18px] h-[18px]" aria-hidden="true" />
              </span>
              <p className="text-[14.5px] leading-[1.68] text-[#475569]">
                Prioritizing clean, maintainable code and accessible interfaces
                &mdash; alongside mentoring students and previously leading
                university initiatives as{' '}
                <strong className="font-semibold text-[#0F172A]">
                  General Secretary, Steering Committee (LUCC)
                </strong>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
