import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaGithub, FaLinkedinIn, FaTwitter, FaFacebookF } from 'react-icons/fa';
import BrandMark3D from './BrandMark3D';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';

const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  twitter: FaTwitter,
  facebook: FaFacebookF,
};

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const navLinks = [
    { label: 'Home', href: isHome ? '#home' : '/#home' },
    { label: 'About', href: isHome ? '#about' : '/#about' },
    { label: 'Biography', to: '/about' },
    { label: 'Experience', href: isHome ? '#experience' : '/#experience' },
    { label: 'Skills', href: isHome ? '#skills' : '/#skills' },
    { label: 'Projects', href: isHome ? '#portfolio' : '/#portfolio' },
    { label: 'Contact', href: isHome ? '#contact' : '/#contact' },
  ];

  return (
    <footer className="bg-[#060608] border-t border-white/[0.08] pt-12 pb-10 sm:pt-14 sm:pb-10">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-start pb-8 border-b border-white/[0.07]">
          {/* Left: Brand Lockup & Details */}
          <div className="md:col-span-5">
            <a
              href={isHome ? '#home' : '/'}
              aria-label="Adil Hussain — Return to top"
              className="inline-flex items-center gap-2.5 group"
            >
              <BrandMark3D />
              <span className="font-display font-bold text-[15px] tracking-[0.14em] uppercase text-[#F4F5F7] group-hover:text-white transition-colors">
                ADIL
              </span>
            </a>
            <p className="mt-3.5 text-[14px] text-[#A1A6B4] leading-[1.65] max-w-[36ch]">
              Software Engineer building scalable web &amp; SaaS platforms,
              alongside independent AI &amp; ML projects.
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12px] text-[#6C7282]">
              <span>{PROFILE.location}</span>
              <span className="text-white/20" aria-hidden="true">
                &middot;
              </span>
              <a
                href={`mailto:${PROFILE.workEmail}`}
                className="text-[#A1A6B4] hover:text-white transition-colors"
              >
                {PROFILE.workEmail}
              </a>
            </p>
          </div>

          {/* Right: Navigation & Social Icons */}
          <div className="md:col-span-7 flex flex-col items-start md:items-end justify-between gap-5 md:pt-1.5">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center md:justify-end gap-x-6 gap-y-2.5"
            >
              {navLinks.map((link) =>
                link.to ? (
                  <Link
                    key={link.label}
                    id={`footer-nav-${link.label.toLowerCase()}`}
                    to={link.to}
                    className="text-sm font-medium text-[#A1A6B4] hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    id={`footer-nav-${link.label.toLowerCase()}`}
                    href={link.href}
                    className="text-sm font-medium text-[#A1A6B4] hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </a>
                )
              )}
            </nav>

            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((item) => {
                const Icon = SOCIAL_ICONS[item.id];
                return (
                  <a
                    key={item.id}
                    id={`footer-social-${item.id}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`Visit Adil Hussain's ${item.label} profile`}
                    className="w-9 h-9 rounded-lg border border-white/[0.08] bg-[#0C0D11] inline-flex items-center justify-center text-[#A1A6B4] hover:text-white hover:border-white/[0.22] hover:bg-[#12141A] transition-colors"
                  >
                    <Icon className="w-[15px] h-[15px]" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Utility Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pr-14 2xl:pr-0">
          <p className="font-mono text-[12.5px] text-[#6C7282]">
            &copy; {currentYear}. All rights reserved.
          </p>

          <div className="flex items-center gap-3 font-mono text-[12.5px] text-[#6C7282]">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F5F7] transition-colors"
            >
              View Resume
            </a>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
