import React, { useState, useEffect } from 'react';
import { FiArrowUp } from 'react-icons/fi';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      id="scroll-to-top-btn"
      onClick={scrollToTop}
      aria-label="Scroll back to top of page"
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 rounded-xl bg-white border border-slate-200 text-[#0F172A] shadow-sm hover:border-[#7C4DE8] hover:text-[#7C4DE8] hover:bg-[#F7F3FF] inline-flex items-center justify-center transition-all duration-150 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      <FiArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
};

export default ScrollToTop;
