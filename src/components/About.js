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
      className="bg-[#060608] border-t border-white/[0.07] py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 sm:mb-12">
          <p className="ds-pill">About</p>
          <h2
            id="about-heading"
            className="font-display section-title font-bold text-[#F4F5F7] mt-4"
          >
            About <span className="text-[#818CF8]">Me</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Column — Obsidian Dossier Card */}
          <Reveal className="lg:col-span-4 h-full">
            <div className="ds-card h-full flex flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <span
                    className="w-1 h-4 rounded-full bg-[#818CF8]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11.5px] uppercase tracking-[0.09em] text-[#D4D8E3]">
                    Quick Profile
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-6 border-t border-white/[0.08]">
                  {QUICK_FACTS.map((fact) => (
                    <div
                      key={fact.label}
                      className="py-3.5 border-b border-white/[0.08] flex flex-col gap-1"
                    >
                      <dt className="ds-label">{fact.label}</dt>
                      <dd className="text-[14.5px] font-medium text-[#F4F5F7]">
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
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#A5B4FC] hover:text-white transition-colors group"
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

          {/* Right Column — High-Contrast Obsidian Bento */}
          <Reveal delay={0.05} className="lg:col-span-8 flex flex-col gap-5">
            {/* Lead Editorial Card */}
            <div className="ds-card border-l-2 border-l-[#818CF8] p-5 sm:p-7">
              <p className="font-display text-lg sm:text-[22px] leading-[1.46] tracking-[-0.015em] text-[#F4F5F7] font-semibold">
                I focus on building reliable, maintainable software &mdash; from
                multi-tenant commercial platforms running in production to
                independent machine learning tools.
              </p>
            </div>

            {/* 2-Card Bento Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
              {/* 01 — Matte Obsidian Card */}
              <div className="ds-card card-elevate flex flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="ds-tile w-10 h-10">
                      <FiLayers className="w-[18px] h-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-[#6C7282]">
                      01 &middot; Production
                    </span>
                  </div>

                  <h3 className="font-display text-[17px] font-semibold text-[#F4F5F7]">
                    Production Software
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#A1A6B4]">
                    <strong className="font-semibold text-[#F4F5F7]">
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
                      className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[11.5px] text-[#D4D8E3]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 02 — Subtle Indigo-Lit Obsidian Card */}
              <div className="relative overflow-hidden rounded-2xl bg-[#0E101A] border border-[#818CF8]/25 p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_50px_-30px_rgba(99,102,241,0.35)] flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#818CF8]/45">
                <div
                  className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#6366F1]/20 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="w-10 h-10 rounded-xl bg-[#818CF8]/15 border border-[#818CF8]/35 text-[#A5B4FC] flex items-center justify-center shrink-0">
                      <FiCpu className="w-[18px] h-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-[#A5B4FC]">
                      02 &middot; Independent
                    </span>
                  </div>

                  <h3 className="font-display text-[17px] font-semibold text-white">
                    Independent AI &amp; ML
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#B4B9C7]">
                    <strong className="font-semibold text-white">
                      Independently,
                    </strong>{' '}
                    I research and deploy applied machine learning &amp; data
                    science systems &mdash; including{' '}
                    <span className="font-medium text-white">Hik-AI</span>{' '}
                    (computer vision) and{' '}
                    <span className="font-medium text-white">CardioAI</span>{' '}
                    (explainable clinical modeling).
                  </p>
                </div>

                <ul className="relative z-10 mt-5 flex flex-wrap gap-1.5">
                  {AI_TAGS.map((tag) => (
                    <li
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md bg-[#818CF8]/12 border border-[#818CF8]/25 font-mono text-[11.5px] text-[#C7D2FE]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Leadership & Mentorship Strip */}
            <div className="ds-card p-4 sm:px-6 sm:py-4 flex items-start sm:items-center gap-4">
              <span className="ds-tile w-10 h-10 mt-0.5 sm:mt-0">
                <FiAward className="w-[18px] h-[18px]" aria-hidden="true" />
              </span>
              <p className="text-[14.5px] leading-[1.68] text-[#A1A6B4]">
                Prioritizing clean, maintainable code and accessible interfaces
                &mdash; alongside mentoring students and previously leading
                university initiatives as{' '}
                <strong className="font-semibold text-[#F4F5F7]">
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
