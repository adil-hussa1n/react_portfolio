import React, { useState } from 'react';
import { FaGithub, FaLinkedinIn, FaTwitter, FaFacebookF } from 'react-icons/fa';
import {
  FiCheck,
  FiCopy,
  FiFileText,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi';
import Reveal from './Reveal';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';

const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  twitter: FaTwitter,
  facebook: FaFacebookF,
};

const Contact = () => {
  const [copiedEmail, setCopiedEmail] = useState(null);

  const handleCopyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    }
  };

  const emailItems = [
    { label: 'Work Email', value: PROFILE.workEmail },
    { label: 'Personal Email', value: PROFILE.personalEmail },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#060608] border-t border-white/[0.07] py-14 sm:py-20 lg:py-24 overflow-x-clip"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-obsidian opacity-65"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <Reveal className="lg:col-span-5">
            <p className="ds-pill">Contact</p>
            <h2
              id="contact-heading"
              className="font-display section-title font-bold text-[#F4F5F7] mt-4"
            >
              Let&apos;s build something{' '}
              <span className="text-[#818CF8]">meaningful.</span>
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.72] text-[#A1A6B4]">
              Have a software engineering opportunity, SaaS project, or
              collaboration in mind? Reach out directly via email, phone, or
              connect on social profiles.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.workEmail}`}
                className="ds-btn-primary min-h-11 px-5 text-sm"
              >
                <FiMail className="w-4 h-4" aria-hidden="true" />
                Email Me
              </a>
              <a
                href={PROFILE.resumeUrl}
                id="contact-resume-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Adil Hussain's resume PDF"
                className="ds-btn-outline min-h-11 px-4 text-sm"
              >
                <FiFileText className="w-4 h-4" aria-hidden="true" />
                View Resume
              </a>
            </div>

            <div className="mt-7 flex items-center gap-1.5">
              {SOCIAL_LINKS.map((item) => {
                const Icon = SOCIAL_ICONS[item.id];
                return (
                  <a
                    key={item.id}
                    id={`contact-social-${item.id}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`Connect with Adil Hussain on ${item.label}`}
                    className="w-10 h-10 rounded-xl bg-[#0C0D11] border border-white/[0.08] inline-flex items-center justify-center text-[#A1A6B4] hover:text-white hover:border-white/[0.22] hover:bg-[#12141A] transition-colors"
                  >
                    <Icon className="w-[16px] h-[16px]" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </Reveal>

          {/* Right Column — Machined Obsidian Direct Channels Card */}
          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="ds-card-flush shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_28px_72px_-28px_rgba(0,0,0,0.95)]">
              <div
                className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#818CF8]/75 to-transparent"
                aria-hidden="true"
              />
              <div className="p-5 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-[#F4F5F7]">
                    Direct Channels
                  </h3>
                  <span className="hidden sm:inline font-mono text-[11px] text-[#6C7282]">
                    {PROFILE.location}
                  </span>
                </div>

                <dl className="space-y-3">
                  {emailItems.map((item) => {
                    const isCopied = copiedEmail === item.value;
                    return (
                      <div
                        key={item.value}
                        className="rounded-xl bg-[#07080C] border border-white/[0.08] p-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:border-white/[0.16] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="ds-tile w-10 h-10">
                            <FiMail className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <dt className="ds-label">{item.label}</dt>
                            <dd className="mt-0.5">
                              <a
                                href={`mailto:${item.value}`}
                                className="text-[14.5px] font-medium text-[#F4F5F7] hover:text-[#A5B4FC] transition-colors break-all"
                              >
                                {item.value}
                              </a>
                            </dd>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopyEmail(item.value)}
                          aria-label={`Copy ${item.label} ${item.value}`}
                          className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono font-medium transition-colors min-h-9 cursor-pointer ${
                            isCopied
                              ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                              : 'bg-white/[0.04] border-white/[0.10] text-[#D4D8E3] hover:border-white/[0.24] hover:text-white'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <FiCheck className="w-3.5 h-3.5" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <FiCopy className="w-3.5 h-3.5" aria-hidden="true" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-xl bg-[#07080C] border border-white/[0.08] p-4 flex items-center gap-3 hover:border-white/[0.16] transition-colors">
                      <span className="ds-tile w-10 h-10">
                        <FiPhone className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <dt className="ds-label">Phone</dt>
                        <dd className="mt-0.5">
                          <a
                            href={`tel:${PROFILE.phone}`}
                            className="text-[14.5px] font-medium text-[#F4F5F7] hover:text-[#A5B4FC] transition-colors"
                          >
                            {PROFILE.phone}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#07080C] border border-white/[0.08] p-4 flex items-center gap-3 hover:border-white/[0.16] transition-colors">
                      <span className="ds-tile w-10 h-10">
                        <FiMapPin className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <dt className="ds-label">Location</dt>
                        <dd className="text-[14.5px] font-medium text-[#F4F5F7] mt-0.5">
                          {PROFILE.location}
                        </dd>
                      </div>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
