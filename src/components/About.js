import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Reveal from './Reveal';
import { PROFILE } from '../data/portfolioData';

const QUICK_FACTS = [
  { label: 'Role', value: PROFILE.role },
  { label: 'Company', value: PROFILE.company },
  { label: 'Education', value: 'B.Sc. CSE, Leading University' },
  { label: 'Location', value: PROFILE.location },
];

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FAF9FF] border-t border-slate-200/75 py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column — Heading & Quick Facts */}
          <Reveal className="lg:col-span-4">
            <p className="ds-pill">About</p>
            <h2
              id="about-heading"
              className="font-display section-title font-extrabold text-[#0F172A] mt-3.5"
            >
              About <span className="text-[#7C3AED]">Me</span>
            </h2>

            <dl className="mt-7 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-6 border-t border-slate-200/80">
              {QUICK_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="py-3.5 border-b border-slate-200/80 flex flex-col gap-1"
                >
                  <dt className="ds-label">{fact.label}</dt>
                  <dd className="text-[15px] font-semibold text-[#0F172A]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Right Column — Readable Editorial Split */}
          <Reveal delay={0.05} className="lg:col-span-8 lg:pt-2 max-w-[64ch]">
            <p className="font-display text-xl sm:text-[23px] leading-[1.5] tracking-[-0.015em] text-[#0F172A] font-semibold">
              I focus on building reliable, maintainable software — from
              multi-tenant commercial platforms running in production to
              independent machine learning tools.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)] space-y-2.5">
                <p className="text-[11px] font-mono font-medium uppercase tracking-[0.09em] text-[#6938D6]">
                  01 &middot; Production Software
                </p>
                <p className="text-[15px] leading-[1.7] text-[#475569]">
                  <strong className="font-semibold text-[#0F172A]">
                    Professionally,
                  </strong>{' '}
                  I architect and build production full-stack applications —
                  including multi-tenant SaaS platforms, point-of-sale and
                  inventory systems, and real-time community portals with React,
                  Node.js, Express, MySQL, MongoDB, Laravel, and clean RESTful
                  APIs.
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)] space-y-2.5">
                <p className="text-[11px] font-mono font-medium uppercase tracking-[0.09em] text-[#6938D6]">
                  02 &middot; Independent AI &amp; ML
                </p>
                <p className="text-[15px] leading-[1.7] text-[#475569]">
                  <strong className="font-semibold text-[#0F172A]">
                    Independently,
                  </strong>{' '}
                  I research, build, and deploy applied solutions across machine
                  learning, artificial intelligence, and data science — including{' '}
                  <span className="font-semibold text-[#0F172A]">Hik-AI</span>{' '}
                  (YOLO26 &amp; Intel OpenVINO) and{' '}
                  <span className="font-semibold text-[#0F172A]">CardioAI</span>{' '}
                  (Scikit-Learn, SHAP &amp; FastAPI).
                </p>
              </div>
            </div>

            <p className="mt-7 text-[16px] leading-[1.75] text-[#475569]">
              I prioritize clean, maintainable code, thoughtful visual details,
              and accessible interfaces — alongside mentoring students and
              previously leading university initiatives as General Secretary of
              the Steering Committee at the Leading University Computer Club
              (LUCC).
            </p>

            <div className="mt-6">
              <Link
                to="/about"
                id="about-full-biography-btn"
                aria-label="Read Adil Hussain's full biography, background, and credentials"
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#6938D6] hover:text-[#552BB0] hover:underline transition-colors group"
              >
                Read full biography &amp; credentials
                <FiArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
