import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiFileText,
  FiSearch,
  FiTerminal,
  FiX,
} from 'react-icons/fi';
import {
  CATEGORY_LABELS,
  PROFILE,
  PROJECTS,
  SOCIAL_LINKS,
} from '../data/portfolioData';

const NAV_COMMANDS = [
  { id: 'nav-home', group: 'Navigation', label: 'Home', hint: 'Section', href: '/#home' },
  { id: 'nav-about', group: 'Navigation', label: 'About', hint: 'Section', href: '/#about' },
  { id: 'nav-experience', group: 'Navigation', label: 'Experience & Education', hint: 'Section', href: '/#experience' },
  { id: 'nav-skills', group: 'Navigation', label: 'Technical Skills', hint: 'Section', href: '/#skills' },
  { id: 'nav-projects', group: 'Navigation', label: 'Featured Projects', hint: 'Section', href: '/#portfolio' },
  { id: 'nav-contact', group: 'Navigation', label: 'Contact', hint: 'Section', href: '/#contact' },
  { id: 'nav-biography', group: 'Navigation', label: 'Full Biography', hint: '/about', route: '/about' },
];

const CommandPalette = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState(null);

  const allItems = useMemo(() => {
    const actionItems = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'View Resume (PDF)',
        hint: 'PDF',
        icon: FiFileText,
        external: PROFILE.resumeUrl,
      },
      {
        id: 'act-copy-work',
        group: 'Actions',
        label: `Copy Work Email`,
        hint: PROFILE.workEmail,
        icon: FiCopy,
        copyValue: PROFILE.workEmail,
      },
      {
        id: 'act-copy-personal',
        group: 'Actions',
        label: `Copy Personal Email`,
        hint: PROFILE.personalEmail,
        icon: FiCopy,
        copyValue: PROFILE.personalEmail,
      },
    ];

    const projectItems = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      label: project.title,
      hint: CATEGORY_LABELS[project.category] || project.category,
      keywords: project.technologies.join(' '),
      icon: FiTerminal,
      external: project.demo || project.github || null,
      href: '/#portfolio',
    }));

    const socialItems = SOCIAL_LINKS.map((item) => ({
      id: `social-${item.id}`,
      group: 'Profiles',
      label: item.label,
      hint: 'External',
      icon: FiArrowUpRight,
      external: item.url,
    }));

    return [
      ...NAV_COMMANDS.map((item) => ({ ...item, icon: item.route ? FiFileText : FiArrowRight })),
      ...actionItems,
      ...projectItems,
      ...socialItems,
    ];
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter((item) =>
      `${item.label} ${item.hint || ''} ${item.group} ${item.keywords || ''}`
        .toLowerCase()
        .includes(q)
    );
  }, [allItems, query]);

  const groupedItems = useMemo(() => {
    const groups = [];
    filteredItems.forEach((item, flatIndex) => {
      let existing = groups.find((g) => g.name === item.group);
      if (!existing) {
        existing = { name: item.group, items: [] };
        groups.push(existing);
      }
      existing.items.push({ ...item, flatIndex });
    });
    return groups;
  }, [filteredItems]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setCopiedId(null);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const focusTimer = setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 20);
      return () => {
        clearTimeout(focusTimer);
        document.body.style.overflow = prevOverflow;
      };
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeItem = async (item) => {
    if (!item) return;

    if (item.copyValue) {
      try {
        await navigator.clipboard.writeText(item.copyValue);
      } catch {
        const input = document.createElement('input');
        input.value = item.copyValue;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopiedId(item.id);
      setTimeout(() => {
        setCopiedId(null);
        onClose();
      }, 650);
      return;
    }

    if (item.route) {
      navigate(item.route);
      onClose();
      return;
    }

    if (item.external) {
      window.open(item.external, '_blank', 'noopener,noreferrer');
      onClose();
      return;
    }

    if (item.href) {
      const hash = item.href.replace('/#', '');
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate(item.href);
      }
      onClose();
    }
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredItems.length ? (prev + 1) % filteredItems.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredItems.length
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : 0
        );
      } else if (e.key === 'Enter' && filteredItems[activeIndex]) {
        e.preventDefault();
        executeItem(filteredItems[activeIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[99998] flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-3 sm:px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[580px] rounded-2xl bg-[#0C0D11]/95 backdrop-blur-2xl border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_32px_90px_-20px_rgba(0,0,0,0.95)] overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
              <FiSearch className="w-4 h-4 text-[#6C7282] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                id="command-palette-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, or actions..."
                className="flex-1 bg-transparent text-base sm:text-sm text-[#F4F5F7] placeholder:text-[#6C7282] focus:outline-none"
                autoComplete="off"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[#6C7282] hover:text-white hover:bg-white/[0.08] transition-colors shrink-0"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-3">
              {groupedItems.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#6C7282]">
                  No commands match &ldquo;{query}&rdquo;
                </div>
              ) : (
                groupedItems.map((group) => (
                  <div key={group.name}>
                    <p className="px-3 pb-1.5 pt-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#6C7282]">
                      {group.name}
                    </p>
                    <ul className="space-y-0.5">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const isSelected = item.flatIndex === activeIndex;
                        const isCopied = copiedId === item.id;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onMouseEnter={() => setActiveIndex(item.flatIndex)}
                              onClick={() => executeItem(item)}
                              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-white/[0.09] text-white'
                                  : 'text-[#A1A6B4] hover:bg-white/[0.06] hover:text-white'
                              }`}
                            >
                              <span className="flex items-center gap-3 min-w-0">
                                {isCopied ? (
                                  <FiCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                                ) : (
                                  <Icon
                                    className={`w-4 h-4 shrink-0 ${
                                      isSelected ? 'text-[#818CF8]' : 'text-[#6C7282]'
                                    }`}
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="text-[13.5px] font-medium truncate">
                                  {isCopied ? 'Copied to clipboard' : item.label}
                                </span>
                              </span>
                              <span className="font-mono text-[11px] text-[#6C7282] shrink-0">
                                {item.hint}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>

            {/* Footer Key Hints */}
            <div className="px-4 py-2.5 border-t border-white/[0.07] bg-[#07080C] flex items-center justify-between gap-4 font-mono text-[10.5px] text-[#6C7282]">
              <div className="flex items-center gap-3">
                <span>
                  <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.10] text-[#D4D8E3]">
                    &uarr;&darr;
                  </kbd>{' '}
                  Navigate
                </span>
                <span>
                  <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.10] text-[#D4D8E3]">
                    &crarr;
                  </kbd>{' '}
                  Select
                </span>
              </div>
              <span>
                <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.10] text-[#D4D8E3]">
                  ESC
                </kbd>{' '}
                Close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default CommandPalette;
