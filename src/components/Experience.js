import React from 'react';
import { FiAward, FiBookOpen } from 'react-icons/fi';
import Reveal from './Reveal';
import { EXPERIENCE, EDUCATION, LEADERSHIP } from '../data/portfolioData';

const Experience = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-white border-t border-slate-200/75 py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="ds-pill">Background</p>
          <h2
            id="experience-heading"
            className="font-display section-title font-extrabold text-[#0F172A] mt-3.5"
          >
            Experience &amp; <span className="text-[#7C3AED]">Education</span>
          </h2>
          <p className="mt-3.5 text-[16px] sm:text-[17px] text-[#475569] leading-[1.7]">
            A concise overview of my professional engineering roles, academic
            foundation, and community leadership.
          </p>
        </Reveal>

        {/* Work Experience Precision Vertical Timeline */}
        <div className="mt-12">
          <p className="ds-label mb-6">Work Experience</p>

          <div className="relative pl-6 sm:pl-9 border-l-2 border-[#EFE7FF] space-y-6">
            {EXPERIENCE.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04} className="relative">
                {/* Timeline Spine Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] sm:-left-[43px] top-6 w-3.5 h-3.5 rounded-full border-2 border-white ${
                    item.current
                      ? 'bg-emerald-500 ring-4 ring-emerald-500/20'
                      : 'bg-[#7C4DE8] ring-4 ring-[#F7F3FF]'
                  }`}
                />

                <article className="ds-card card-elevate p-5 sm:p-7">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                    <div className="md:col-span-4 space-y-1.5">
                      <p className="font-mono text-[13px] sm:text-[13.5px] font-medium text-[#0F172A] tabular-nums">
                        {item.period}
                      </p>
                      <p className="text-[13.5px] text-[#64748B]">
                        {item.location}
                      </p>
                      {item.current && (
                        <div className="pt-1.5">
                          <span className="ds-badge-emerald">Current</span>
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-8 min-w-0">
                      <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-[-0.02em] text-[#0F172A]">
                        {item.role}
                      </h3>
                      <p className="text-[15px] font-semibold text-[#6938D6] mt-0.5">
                        {item.company}
                      </p>

                      <ul className="mt-4 space-y-2.5 text-[15px] sm:text-[15.5px] leading-[1.7] text-[#475569]">
                        {item.highlights.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-3">
                            <span
                              className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#7C4DE8] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Education & Leadership Studio Cards */}
        <div className="mt-12 pt-10 border-t border-slate-200/80">
          <p className="ds-label mb-5">Education &amp; Leadership</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION.map((item) => (
              <Reveal key={item.id} className="h-full">
                <article className="ds-card-flush card-elevate h-full">
                  <div
                    className="h-[3px] w-full bg-gradient-to-r from-[#7C4DE8] via-[#915EFF] to-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <div className="p-5 sm:p-6 flex items-start gap-4">
                    <span className="ds-tile w-11 h-11">
                      <FiBookOpen className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[12.5px] text-[#64748B] tabular-nums">
                        {item.period} &middot; {item.location}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold tracking-[-0.015em] text-[#0F172A]">
                        {item.credential}
                      </h3>
                      <p className="text-[14.5px] font-semibold text-[#6938D6] mt-0.5">
                        {item.institution}
                      </p>
                      <p className="mt-3 text-[15px] leading-[1.7] text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}

            {LEADERSHIP.map((item) => (
              <Reveal key={item.id} delay={0.04} className="h-full">
                <article className="ds-card-flush card-elevate h-full">
                  <div
                    className="h-[3px] w-full bg-gradient-to-r from-[#7C4DE8] via-[#915EFF] to-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <div className="p-5 sm:p-6 flex items-start gap-4">
                    <span className="ds-tile w-11 h-11">
                      <FiAward className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[12.5px] text-[#64748B] tabular-nums">
                        {item.period} &middot; {item.location}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold tracking-[-0.015em] text-[#0F172A]">
                        {item.role}
                      </h3>
                      <p className="text-[14.5px] font-semibold text-[#6938D6] mt-0.5">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-[15px] leading-[1.7] text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
