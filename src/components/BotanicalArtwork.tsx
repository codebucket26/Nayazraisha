import React from 'react';

export const EucalyptusBranch: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <svg
    viewBox="0 0 220 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    {/* Main delicate stem */}
    <path
      d="M28 248C48 195 88 130 176 26"
      stroke="#25523B"
      strokeWidth="1.6"
      strokeLinecap="round"
      opacity="0.8"
    />
    {/* Secondary twig */}
    <path
      d="M78 166C106 160 138 148 172 118"
      stroke="#2E6347"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.65"
    />
    {/* Eucalyptus leaves */}
    <ellipse cx="48" cy="204" rx="16" ry="26" transform="rotate(-32 48 204)" fill="#3A7A58" fillOpacity="0.34" stroke="#1E4A33" strokeWidth="1" />
    <ellipse cx="86" cy="196" rx="14" ry="22" transform="rotate(36 86 196)" fill="#2D6A4A" fillOpacity="0.28" stroke="#1E4A33" strokeWidth="1" />
    <ellipse cx="74" cy="142" rx="15" ry="25" transform="rotate(-38 74 142)" fill="#3A7A58" fillOpacity="0.36" stroke="#1E4A33" strokeWidth="1" />
    <ellipse cx="122" cy="154" rx="13" ry="21" transform="rotate(42 122 154)" fill="#4A8B68" fillOpacity="0.3" stroke="#1E4A33" strokeWidth="1" />
    <ellipse cx="106" cy="96" rx="14" ry="23" transform="rotate(-30 106 96)" fill="#2D6A4A" fillOpacity="0.32" stroke="#1E4A33" strokeWidth="1" />
    <ellipse cx="152" cy="112" rx="12" ry="19" transform="rotate(34 152 112)" fill="#3A7A58" fillOpacity="0.32" stroke="#1E4A33" strokeWidth="1" />
    <ellipse cx="144" cy="58" rx="12" ry="20" transform="rotate(-22 144 58)" fill="#2D6A4A" fillOpacity="0.34" stroke="#1E4A33" strokeWidth="1" />
    <ellipse cx="179" cy="40" rx="10" ry="16" transform="rotate(14 179 40)" fill="#3A7A58" fillOpacity="0.38" stroke="#1E4A33" strokeWidth="1" />
    {/* Subtle brass berries */}
    <circle cx="96" cy="134" r="3" fill="#A67C37" opacity="0.85" />
    <circle cx="136" cy="88" r="2.6" fill="#A67C37" opacity="0.8" />
    <circle cx="164" cy="70" r="2.2" fill="#A67C37" opacity="0.75" />
  </svg>
);

export const BotanicalDivider: React.FC<{ className?: string; light?: boolean }> = ({
  className = '',
  light = false,
}) => {
  const stroke = light ? '#E5C88B' : '#8C6220';
  const leafFill = light ? 'rgba(229, 200, 139, 0.35)' : 'rgba(46, 106, 74, 0.35)';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div
        className="h-[1px] w-12 sm:w-20"
        style={{ background: `linear-gradient(90deg, transparent, ${stroke})` }}
      />
      <svg width="36" height="16" viewBox="0 0 36 16" fill="none">
        <path
          d="M18 8C14 3 8 3 4 8C8 13 14 13 18 8Z"
          fill={leafFill}
          stroke={stroke}
          strokeWidth="1"
        />
        <path
          d="M18 8C22 3 28 3 32 8C28 13 22 13 18 8Z"
          fill={leafFill}
          stroke={stroke}
          strokeWidth="1"
        />
        <circle cx="18" cy="8" r="2" fill={stroke} />
      </svg>
      <div
        className="h-[1px] w-12 sm:w-20"
        style={{ background: `linear-gradient(270deg, transparent, ${stroke})` }}
      />
    </div>
  );
};
