import React from 'react';

const BrandMark3D = () => (
  <span
    aria-hidden="true"
    className="relative inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] group-hover:border-[#818CF8]/50 group-hover:shadow-[0_0_20px_-4px_rgba(129,140,248,0.45)] transition-all duration-300 shrink-0"
  >
    <span className="pointer-events-none absolute w-5 h-5 rounded-full bg-[#818CF8]/25 blur-sm" />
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
