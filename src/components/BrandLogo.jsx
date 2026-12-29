import React from 'react';

/** Glowing circular segmented ring logo matching the ONTIC PRIOR visual identity. */
export default function BrandLogo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="opRing" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38E8FF" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <filter id="opGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx="32" cy="32" r="24" stroke="url(#opRing)" strokeWidth="4.5" strokeDasharray="34 10" filter="url(#opGlow)" />
      <circle cx="32" cy="32" r="14" stroke="#7DD3FC" strokeWidth="3.5" strokeDasharray="24 8" />
      <circle cx="32" cy="32" r="5" fill="#38E8FF" />
    </svg>
  );
}
