import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'portfolio', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
      if (!isHome) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      const sections = ['home', ...NAV_ITEMS.map((item) => item.id)];
      const scrollPosition = window.scrollY + 120;
      let current = 'home';

      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          current = sections[i];
          break;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  const getHref = (id) => (isHome ? `#${id}` : `/#${id}`);

  const isNavItemActive = (id) => {
    if (location.pathname === '/about') {
      return id === 'about';
    }
    return activeSection === id;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 w-full border-b bg-white/95 backdrop-blur-md transition-all duration-200 ${scrolled || isOpen
        ? 'border-slate-200/90 shadow-[0_2px_12px_-6px_rgba(15,23,42,0.08)]'
        : 'border-slate-200/60'
        }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-site mx-auto h-16 lg:h-[70px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-4"
      >
        {/* Brand Lockup */}
        <a
          href={isHome ? '#home' : '/'}
          id="nav-brand-logo"
          aria-label="Adil Hussain — Return to top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
        >
          <span className="w-8 h-8 rounded-lg bg-[#7C4DE8] group-hover:bg-[#6938D6] text-white font-display font-extrabold text-[13px] tracking-tight inline-flex items-center justify-center shadow-[0_4px_12px_-4px_rgba(124,77,232,0.45)] transition-colors">
            AH
          </span>
          <span className="font-display font-bold text-[15.5px] tracking-[-0.02em] text-[#0F172A] group-hover:text-[#6938D6] transition-colors">
            {PROFILE.name}
          </span>
        </a>

        {/* Generously Spaced Desktop Links */}
        <div className="hidden md:flex items-center md:gap-5 lg:gap-7 min-w-0">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.id);
            return (
              <a
                key={item.id}
                id={`nav-link-${item.id}`}
                href={getHref(item.id)}
                aria-current={active ? 'location' : undefined}
                onClick={() => isHome && setActiveSection(item.id)}
                className={`relative py-2 text-[14px] whitespace-nowrap shrink-0 transition-colors duration-150 ${active
                  ? 'text-[#7C4DE8] font-semibold'
                  : 'text-[#475569] font-medium hover:text-[#0F172A]'
                  }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#7C4DE8] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={PROFILE.resumeUrl}
            id="nav-resume-btn"
            download={PROFILE.resumeDownloadName}
            aria-label="Download Adil Hussain resume PDF"
            className="hidden lg:inline-flex ds-btn-outline min-h-9 px-3.5 text-[13px]"
          >
            <FiDownload className="w-3.5 h-3.5" aria-hidden="true" />
            Resume
          </a>
          <a
            href={getHref('contact')}
            id="nav-contact-cta"
            className="ds-btn-primary min-h-9 px-4 text-[13px]"
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          id="mobile-menu-toggle-btn"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-controls="mobile-menu"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-xl text-[#0F172A] hover:bg-[#F7F3FF] hover:text-[#7C4DE8] transition-colors"
        >
          {isOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-white border-b border-slate-200/90 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.12)]"
          >
            <div className="max-w-site mx-auto px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isNavItemActive(item.id);
                return (
                  <a
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    href={getHref(item.id)}
                    aria-current={active ? 'location' : undefined}
                    onClick={() => {
                      if (isHome) setActiveSection(item.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center min-h-[44px] px-3.5 rounded-xl text-[15px] font-medium transition-colors ${active
                      ? 'bg-[#F7F3FF] text-[#6938D6] border border-[#EFE7FF] font-semibold'
                      : 'text-[#475569] hover:bg-slate-50 hover:text-[#0F172A]'
                      }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-200/80 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeDownloadName}
                  onClick={() => setIsOpen(false)}
                  className="ds-btn-outline min-h-[44px] px-4 text-sm w-full"
                >
                  <FiDownload className="w-4 h-4" aria-hidden="true" />
                  Download Resume
                </a>
                <a
                  href={getHref('contact')}
                  onClick={() => setIsOpen(false)}
                  className="ds-btn-primary min-h-[44px] px-4 text-sm w-full"
                >
                  Contact
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
