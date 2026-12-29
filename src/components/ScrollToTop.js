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
      className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-10 h-10 rounded-xl bg-[#12141A]/90 backdrop-blur-md border border-white/[0.12] text-[#F4F5F7] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.8)] hover:border-[#818CF8]/45 hover:text-white hover:bg-[#181B23] inline-flex items-center justify-center transition-all duration-150 cursor-pointer ${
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
