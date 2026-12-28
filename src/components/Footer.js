import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaGithub, FaLinkedinIn, FaTwitter, FaFacebookF } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';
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

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-slate-200/80 py-10 sm:py-12">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-slate-200/80">
          <div className="max-w-sm">
            <a
              href={isHome ? '#home' : '/'}
              className="inline-flex items-center gap-2.5 group"
            >
              <BrandMark3D />
              <span className="font-display font-bold text-[15.5px] tracking-[-0.02em] text-[#0F172A] group-hover:text-[#6938D6] transition-colors">
                {PROFILE.name}
              </span>
            </a>
            <p className="mt-3 text-[14.5px] text-[#475569] leading-[1.65]">
              Full-stack web systems &amp; independent AI projects &middot;{' '}
              {PROFILE.location}.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2.5"
          >
            {navLinks.map((link) =>
              link.to ? (
                <Link
                  key={link.label}
                  id={`footer-nav-${link.label.toLowerCase()}`}
                  to={link.to}
                  className="text-sm font-medium text-[#475569] hover:text-[#6938D6] hover:underline underline-offset-4 transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  id={`footer-nav-${link.label.toLowerCase()}`}
                  href={link.href}
                  className="text-sm font-medium text-[#475569] hover:text-[#6938D6] hover:underline underline-offset-4 transition-colors"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] font-mono text-[#64748B]">
            &copy; {currentYear} {PROFILE.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-1.5">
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
                    className="w-9 h-9 rounded-lg border border-slate-200/80 bg-[#FAF9FF] inline-flex items-center justify-center text-[#475569] hover:text-[#6938D6] hover:border-[#DDCCFF] hover:bg-[#F7F3FF] transition-colors"
                  >
                    <Icon className="w-[15px] h-[15px]" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] font-semibold text-[#0F172A] hover:border-[#C4A5FF] hover:bg-[#F7F3FF] hover:text-[#6938D6] transition-colors cursor-pointer"
            >
              Back to top
              <FiArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
