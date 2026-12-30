import React, { useId } from 'react';

const BrandMark3D = () => {
  const uid = useId();
  const barId = `${uid}-bar`;
  const barShadowId = `${uid}-bar-shadow`;
  const rightId = `${uid}-right`;
  const leftId = `${uid}-left`;

  return (
    <span
      aria-hidden="true"
      className="relative overflow-hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#161829]/95 border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] group-hover:border-[#818CF8]/50 group-hover:shadow-[0_0_22px_-4px_rgba(129,140,248,0.5)] transition-all duration-300 shrink-0"
    >
      <span className="pointer-events-none absolute w-6 h-6 rounded-full bg-[#818CF8]/35 blur-md brand-logo-glow" />
      <span className="pointer-events-none absolute inset-y-0 -left-full w-full bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 brand-logo-sheen" />
      <span className="relative z-10 inline-flex items-center justify-center brand-logo-stage group-hover:scale-110 transition-transform duration-300">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[22px] h-[22px] brand-logo-float"
        >
        <defs>
          <linearGradient
            id={barId}
            x1="20"
            y1="37"
            x2="42"
            y2="46"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#9AA8FF" />
            <stop offset="100%" stopColor="#7C86F9" />
          </linearGradient>
          <linearGradient
            id={barShadowId}
            x1="24"
            y1="45"
            x2="42"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#4C43D8" />
            <stop offset="100%" stopColor="#312B9A" />
          </linearGradient>
          <linearGradient
            id={rightId}
            x1="33"
            y1="12"
            x2="50"
            y2="54"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#4338CA" />
            <stop offset="48%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#737BFF" />
          </linearGradient>
          <linearGradient
            id={leftId}
            x1="32"
            y1="10"
            x2="13"
            y2="54"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#E0E7FF" />
            <stop offset="42%" stopColor="#A5B4FC" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>

        {/* Crossbar lit facet */}
        <path
          d="M23 37.5 L41 37.5 L43.5 45.5 L20.5 45.5 Z"
          fill={`url(#${barId})`}
        />
        {/* Crossbar diagonal fold shadow */}
        <path
          d="M38.5 37.5 L42.5 45.5 L22.5 45.5 Z"
          fill={`url(#${barShadowId})`}
        />
        {/* Right descending ribbon leg */}
        <path
          d="M37.25 10 L54 54 L43.5 54 L31.6 22.8 Z"
          fill={`url(#${rightId})`}
        />
        {/* Left ascending ribbon leg */}
        <path
          d="M26.75 10 L37.25 10 L20.5 54 L10 54 Z"
          fill={`url(#${leftId})`}
        />
        </svg>
      </span>
    </span>
  );
};

export default BrandMark3D;
