import React, { useEffect, useRef, useState } from 'react';

const Reveal = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      (window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return undefined;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && window.scrollY > 0) {
          setSettled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} ${settled ? 'reveal-settle' : ''}`.trim()}
      style={
        settled && delay > 0
          ? { animationDelay: `${Math.min(delay, 0.2)}s` }
          : undefined
      }
    >
      {children}
    </div>
  );
};

export default Reveal;
