import React from 'react';

const BrandMark3D = () => (
  <span
    aria-hidden="true"
    className="relative inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#F7F3FF] border border-[#EFE7FF] shadow-[0_6px_18px_-8px_rgba(124,77,232,0.45)] group-hover:border-[#C4A5FF] group-hover:shadow-[0_10px_24px_-8px_rgba(124,77,232,0.62)] transition-all duration-300 shrink-0"
  >
    <span className="pointer-events-none absolute w-5 h-5 rounded-full bg-[#7C4DE8]/25 blur-sm" />
    <span className="brand-cube-scene group-hover:scale-110 transition-transform duration-300">
      <span className="brand-cube">
        <span className="brand-cube-face brand-cube-front" />
        <span className="brand-cube-face brand-cube-back" />
        <span className="brand-cube-face brand-cube-right" />
        <span className="brand-cube-face brand-cube-left" />
        <span className="brand-cube-face brand-cube-top" />
        <span className="brand-cube-face brand-cube-bottom" />
      </span>
    </span>
  </span>
);

export default BrandMark3D;
