import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FiFileText, FiMenu, FiSearch, FiX } from 'react-icons/fi';
import BrandMark3D from './BrandMark3D';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'portfolio', label: 'Projects' },
];

const Navbar = ({ onOpenCommand }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      if (!isHome) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      const sections = ['home', ...NAV_ITEMS.map((item) => item.id), 'contact'];
      const scrollPosition = window.scrollY + 130;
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
    <>
      {/* Live Top Reading Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#6366F1] via-[#818CF8] to-[#F4F5F7] pointer-events-none"
        aria-hidden="true"
      />

      {/* Floating Glass Dock Header */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto max-w-[1100px] mx-auto h-14 sm:h-[60px] px-3 sm:px-4 rounded-2xl bg-[#0C0D11]/82 backdrop-blur-xl border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_50px_-20px_rgba(0,0,0,0.85)] flex items-center justify-between gap-2 sm:gap-4"
        >
          {/* Brand Lockup */}
          <a
            href={isHome ? '#home' : '/'}
            id="nav-brand-logo"
            aria-label="Adil Hussain — Return to top"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <BrandMark3D />
            <span className="font-display font-bold text-[15px] tracking-[-0.02em] text-[#F4F5F7] group-hover:text-white transition-colors">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop Links with Sliding Glass Pill */}
          <div className="hidden md:flex items-center gap-1 min-w-0">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.id);
              return (
                <a
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  href={getHref(item.id)}
                  aria-current={active ? 'location' : undefined}
                  onClick={() => isHome && setActiveSection(item.id)}
                  className={`relative px-3 py-1.5 text-[13.5px] rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'text-white font-semibold'
                      : 'text-[#A1A6B4] font-medium hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-white/[0.09] border border-white/[0.10] -z-10"
                      aria-hidden="true"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              type="button"
              id="nav-command-btn"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.10] hover:border-white/[0.22] px-2.5 h-9 font-mono text-[11px] text-[#A1A6B4] hover:text-white transition-colors cursor-pointer"
            >
              <FiSearch className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="px-1 py-0.2 rounded bg-white/[0.06] text-[10px] text-[#D4D8E3]">
                ⌘K
              </kbd>
            </button>

            <a
              href={PROFILE.resumeUrl}
              id="nav-resume-btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Adil Hussain's resume PDF"
              className="hidden lg:inline-flex ds-btn-outline h-9 px-3 text-[13px]"
            >
              <FiFileText className="w-3.5 h-3.5" aria-hidden="true" />
              Resume
            </a>

            <a
              href={getHref('contact')}
              id="nav-contact-cta"
              aria-current={isHome && activeSection === 'contact' ? 'location' : undefined}
              onClick={() => isHome && setActiveSection('contact')}
              className="ds-btn-primary h-9 px-3.5 text-[13px]"
            >
              Contact
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.10] text-[#D4D8E3] hover:text-white hover:bg-white/[0.09] transition-colors"
            >
              <FiSearch className="w-4 h-4" />
            </button>
            <button
              type="button"
              id="mobile-menu-toggle-btn"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.10] text-[#F4F5F7] hover:bg-white/[0.09] transition-colors"
            >
              {isOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Floating Obsidian Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto md:hidden mt-2 max-w-[1100px] mx-auto rounded-2xl bg-[#0C0D11]/95 backdrop-blur-2xl border border-white/[0.12] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.92)] overflow-hidden"
            >
              <div className="p-3 space-y-1">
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
                      className={`flex items-center min-h-[44px] px-3.5 rounded-xl text-[15px] font-medium transition-colors ${
                        active
                          ? 'bg-white/[0.09] text-white border border-white/[0.10] font-semibold'
                          : 'text-[#A1A6B4] hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}

                <div className="pt-3 mt-2 border-t border-white/[0.08] flex flex-col sm:flex-row gap-2">
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="ds-btn-outline min-h-[44px] px-4 text-sm w-full"
                  >
                    <FiFileText className="w-4 h-4" aria-hidden="true" />
                    View Resume
                  </a>
                  <a
                    href={getHref('contact')}
                    onClick={() => {
                      if (isHome) setActiveSection('contact');
                      setIsOpen(false);
                    }}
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
    </>
  );
};

export default Navbar;
