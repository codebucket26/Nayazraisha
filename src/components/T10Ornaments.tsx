import React from 'react';
import { motion } from 'motion/react';
import { weddingData } from '../data/weddingData';

/**
 * Thin gold horizontal line with a central deep-crimson diamond
 * flanked by two smaller gold diamonds and end-dots.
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
 * Compact diamond cluster header ornament.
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
 * Intricate crimson-red filigree scrollwork divider.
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

/**
 * Animated Ornamental Bridge filling transition spaces between sections:
 * - 'blessing': Scroll-drawn vertical gold vine + Quranic pair blessing medallion (Hero -> Love Story)
 * - 'rings': Interlocking golden rings & pulsing crimson heart crest + vine (Scratch Scroll -> Meet the Couple)
 * - 'rosette': Delicate scroll-drawn botanical stem & pulsing gold-crimson rosette (between lower sections)
 */
export const SectionFiligreeBridge: React.FC<{
  variant?: 'blessing' | 'rings' | 'rosette';
}> = ({ variant = 'rosette' }) => {
  return (
    <div className="relative z-20 flex flex-col items-center justify-center py-2 sm:py-3 px-4 select-none overflow-visible">
      {/* Top Scroll-Drawn Vertical Gold Stem with Leaf Curls */}
      <svg
        width="84"
        height="46"
        viewBox="0 0 84 46"
        fill="none"
        aria-hidden="true"
        className="overflow-visible"
      >
        <motion.path
          d="M42 2 L42 44"
          stroke="#9C7C44"
          strokeWidth="1"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        <motion.path
          d="M42 24 C32 22 24 15 26 10 C28 6 35 10 42 20 M42 24 C52 22 60 15 58 10 C56 6 49 10 42 20"
          stroke="#8C6D32"
          strokeWidth="0.95"
          fill="rgba(156, 124, 68, 0.08)"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.15, ease: 'easeOut' }}
        />
        <circle cx="42" cy="3" r="1.8" fill="#78171E" />
      </svg>

      {/* Center Animated Emblem */}
      {variant === 'blessing' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 8 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="t10-frosted-card relative rounded-full px-7 sm:px-10 py-3.5 sm:py-4 text-center max-w-sm mx-auto border border-[#C9B38C]/65"
        >
          <p className="font-arabic text-xl sm:text-2xl text-[#6E141A] leading-relaxed">
            {weddingData.quranicBlessing.arabic}
          </p>
          <p className="font-t10-body italic text-xs sm:text-sm text-[#7A5C2E] mt-0.5">
            &ldquo;{weddingData.quranicBlessing.shortTranslation}&rdquo;
          </p>
        </motion.div>
      )}

      {variant === 'rings' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.86 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center py-1"
          aria-hidden="true"
        >
          {/* Soft pulsing golden aura */}
          <motion.div
            animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.25, 0.55, 0.25] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-radial from-[#D4B46A]/35 to-transparent blur-md pointer-events-none"
          />

          {/* Interlocking Golden Wedding Rings + Pulsing Crimson Heart */}
          <svg width="128" height="54" viewBox="0 0 128 54" fill="none">
            {/* Side filigree curls */}
            <path
              d="M8 28 C18 28 22 20 30 22 C35 23 36 28 32 30 C28 31 27 27 30 25"
              stroke="#9C7C44"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path
              d="M120 28 C110 28 106 20 98 22 C93 23 92 28 96 30 C100 31 101 27 98 25"
              stroke="#9C7C44"
              strokeWidth="1"
              strokeLinecap="round"
            />
            {/* Left Ring */}
            <circle
              cx="56"
              cy="29"
              r="14"
              stroke="url(#ringGoldL)"
              strokeWidth="2.3"
              fill="rgba(255, 250, 240, 0.25)"
            />
            {/* Right Interlocked Ring */}
            <circle
              cx="72"
              cy="29"
              r="14"
              stroke="url(#ringGoldR)"
              strokeWidth="2.3"
              fill="rgba(255, 250, 240, 0.18)"
            />
            {/* Top Diamond Crown */}
            <polygon points="64,6 67,11 64,15 61,11" fill="#D4AF37" stroke="#7A5A1E" strokeWidth="0.6" />
            <defs>
              <linearGradient id="ringGoldL" x1="42" y1="15" x2="70" y2="43" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E6C77B" />
                <stop offset="50%" stopColor="#9C7832" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
              <linearGradient id="ringGoldR" x1="58" y1="15" x2="86" y2="43" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="50%" stopColor="#8C6928" />
                <stop offset="100%" stopColor="#E8CB82" />
              </linearGradient>
            </defs>
          </svg>

          {/* Tiny Pulsing Crimson Heart Floating at Ring Intersection */}
          <motion.svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            animate={{ scale: [1, 1.24, 1], y: [0, -2, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[24px]"
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill="#78171E"
            />
          </motion.svg>
        </motion.div>
      )}

      {variant === 'rosette' && (
        <motion.div
          animate={{ rotate: [0, 90, 180, 270, 360] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
          className="my-0.5"
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect
              x="14"
              y="3"
              width="15.5"
              height="15.5"
              transform="rotate(45 14 3)"
              stroke="#9C7C44"
              strokeWidth="1"
              fill="rgba(255,250,244,0.65)"
            />
            <rect
              x="14"
              y="7"
              width="9.9"
              height="9.9"
              transform="rotate(45 14 7)"
              fill="#78171E"
            />
            <circle cx="14" cy="14" r="2" fill="#EAD7AE" />
          </svg>
        </motion.div>
      )}

      {/* Bottom Scroll-Drawn Vertical Gold Stem */}
      <svg
        width="84"
        height="46"
        viewBox="0 0 84 46"
        fill="none"
        aria-hidden="true"
        className="overflow-visible"
      >
        <motion.path
          d="M42 2 L42 44"
          stroke="#9C7C44"
          strokeWidth="1"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
        />
        <motion.path
          d="M42 22 C32 24 24 31 26 36 C28 40 35 36 42 26 M42 22 C52 24 60 31 58 36 C56 40 49 36 42 26"
          stroke="#8C6D32"
          strokeWidth="0.95"
          fill="rgba(156, 124, 68, 0.08)"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.25, ease: 'easeOut' }}
        />
        <circle cx="42" cy="43" r="1.8" fill="#78171E" />
      </svg>
    </div>
  );
};
