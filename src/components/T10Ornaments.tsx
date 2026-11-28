import React from 'react';

/**
 * Thin gold horizontal line with a central deep-crimson diamond
 * flanked by two smaller gold diamonds and end-dots (Screenshots 3, 6, 8, 9, 10).
 */
export const DiamondLineDivider: React.FC<{
  className?: string;
  widthClass?: string;
}> = ({ className = '', widthClass = 'w-28 sm:w-36' }) => (
  <div className={`flex items-center justify-center gap-1.5 ${className}`} aria-hidden="true">
    <span className="w-1 h-1 rounded-full bg-[#9C7C44]" />
    <span className={`h-[0.8px] ${widthClass} max-w-[68px] bg-[#9C7C44]/75`} />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#9C7C44]" />
    <span className="w-2.5 h-2.5 rotate-45 bg-[#78171E] mx-0.5 shadow-2xs" />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#9C7C44]" />
    <span className={`h-[0.8px] ${widthClass} max-w-[68px] bg-[#9C7C44]/75`} />
    <span className="w-1 h-1 rounded-full bg-[#9C7C44]" />
  </div>
);

/**
 * Compact diamond cluster header ornament (above Meet the Couple / Venues / Counting the Days).
 */
export const TopDiamondCluster: React.FC<{ className?: string; withLines?: boolean }> = ({
  className = '',
  withLines = false,
}) => (
  <div className={`flex items-center justify-center gap-1.5 ${className}`} aria-hidden="true">
    {withLines && <span className="h-[0.8px] w-8 sm:w-12 bg-[#9C7C44]/65" />}
    <span className="w-1 h-1 rotate-45 bg-[#9C7C44]" />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#9C7C44]" />
    <span className="w-2.5 h-2.5 rotate-45 bg-[#78171E] mx-0.5" />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#9C7C44]" />
    <span className="w-1 h-1 rotate-45 bg-[#9C7C44]" />
    {withLines && <span className="h-[0.8px] w-8 sm:w-12 bg-[#9C7C44]/65" />}
  </div>
);

/**
 * Intricate crimson-red filigree scrollwork divider (Screenshots 4 & 5 around "Two Hearts, One Celebration").
 */
export const RedFiligreeDivider: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <div
    className={`flex items-center justify-center ${className}`}
    style={flip ? { transform: 'scaleY(-1)' } : undefined}
    aria-hidden="true"
  >
    <svg width="190" height="20" viewBox="0 0 190 20" fill="none">
      <line x1="8" y1="10" x2="66" y2="10" stroke="#9B2C32" strokeWidth="0.8" strokeOpacity="0.7" />
      <circle cx="68" cy="10" r="1.3" fill="#8A1C22" />
      {/* Center Victorian scrollwork */}
      <path
        d="M95 4 C91 4 89 8 92 10 C88 12 83 7 79 9 C76 10.5 78 14 81 13 C84 12 85 9 88 10 C91 11 92 15 95 16 C98 15 99 11 102 10 C105 9 106 12 109 13 C112 14 114 10.5 111 9 C107 7 102 12 98 10 C101 8 99 4 95 4 Z"
        stroke="#8A1C22"
        strokeWidth="1.1"
        fill="rgba(138, 28, 34, 0.12)"
      />
      <path
        d="M74 10 C76 6 82 5 85 8 M116 10 C114 6 108 5 105 8"
        stroke="#8A1C22"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <circle cx="122" cy="10" r="1.3" fill="#8A1C22" />
      <line x1="124" y1="10" x2="182" y2="10" stroke="#9B2C32" strokeWidth="0.8" strokeOpacity="0.7" />
    </svg>
  </div>
);
