import React from 'react';
import { FiAward, FiBookOpen } from 'react-icons/fi';
import Reveal from './Reveal';
import { EXPERIENCE, EDUCATION, LEADERSHIP } from '../data/portfolioData';

const Experience = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[#060608] border-t border-white/[0.07] py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="ds-pill">Background</p>
          <h2
            id="experience-heading"
            className="font-display section-title font-bold text-[#F4F5F7] mt-4"
          >
            Experience &amp; <span className="text-[#818CF8]">Education</span>
          </h2>
          <p className="mt-3.5 text-[16px] sm:text-[17px] text-[#A1A6B4] leading-[1.7]">
            A concise overview of my professional engineering roles, academic
            foundation, and community leadership.
          </p>
        </Reveal>

        {/* Precision Vertical Hairline Timeline */}
        <div className="mt-12">
          <p className="ds-label mb-6">Work Experience</p>

          <div className="relative pl-6 sm:pl-9 border-l border-white/[0.12] space-y-6">
            {EXPERIENCE.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] sm:-left-[43px] top-6 w-3 h-3 rounded-full border-2 border-[#060608] ${
                    item.current
                      ? 'bg-emerald-400 ring-4 ring-emerald-500/20'
                      : 'bg-[#818CF8] ring-4 ring-[#818CF8]/15'
                  }`}
                />

                <article className="ds-card card-elevate p-5 sm:p-7">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                    <div className="md:col-span-4 space-y-1.5">
                      <p className="font-mono text-[13px] sm:text-[13.5px] font-medium text-[#F4F5F7] tabular-nums">
                        {item.period}
                      </p>
                      <p className="text-[13.5px] text-[#6C7282]">
                        {item.location}
                      </p>
                      {item.current && (
                        <div className="pt-1.5">
                          <span className="ds-badge-emerald">Current</span>
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-8 min-w-0">
                      <h3 className="font-display text-xl sm:text-[22px] font-semibold tracking-[-0.02em] text-[#F4F5F7]">
                        {item.role}
                      </h3>
                      <p className="text-[15px] font-medium text-[#A5B4FC] mt-0.5">
                        {item.company}
                      </p>

                      <ul className="mt-4 space-y-2.5 text-[15px] leading-[1.72] text-[#A1A6B4]">
                        {item.highlights.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-3">
                            <span
                              className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#818CF8] shrink-0"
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

        {/* Education & Leadership Bento Cards */}
        <div className="mt-12 pt-10 border-t border-white/[0.07]">
          <p className="ds-label mb-5">Education &amp; Leadership</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {EDUCATION.map((item) => (
              <Reveal key={item.id} className="h-full">
                <article className="ds-card-flush card-elevate h-full">
                  <div
                    className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#818CF8]/70 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="p-5 sm:p-6 flex items-start gap-4">
                    <span className="ds-tile w-11 h-11">
                      <FiBookOpen className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[12.5px] text-[#6C7282] tabular-nums">
                        {item.period} &middot; {item.location}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-semibold tracking-[-0.015em] text-[#F4F5F7]">
                        {item.credential}
                      </h3>
                      <p className="text-[14.5px] font-medium text-[#A5B4FC] mt-0.5">
                        {item.institution}
                      </p>
                      <p className="mt-3 text-[14.5px] leading-[1.7] text-[#A1A6B4]">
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
                    className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#818CF8]/70 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="p-5 sm:p-6 flex items-start gap-4">
                    <span className="ds-tile w-11 h-11">
                      <FiAward className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[12.5px] text-[#6C7282] tabular-nums">
                        {item.period} &middot; {item.location}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-semibold tracking-[-0.015em] text-[#F4F5F7]">
                        {item.role}
                      </h3>
                      <p className="text-[14.5px] font-medium text-[#A5B4FC] mt-0.5">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-[14.5px] leading-[1.7] text-[#A1A6B4]">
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
