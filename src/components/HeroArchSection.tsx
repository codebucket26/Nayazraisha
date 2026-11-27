import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { BotanicalDivider, EucalyptusBranch } from './BotanicalArtwork';

interface HeroArchSectionProps {
  isOpened: boolean;
  showScrollCue: boolean;
}

export const HeroArchSection: React.FC<HeroArchSectionProps> = ({ isOpened, showScrollCue }) => {
  const scrollToNext = () => {
    const el = document.getElementById('couple-showcase');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-between pt-4 pb-4 sm:pt-10 sm:pb-8 px-4 overflow-hidden"
    >
      {/* Corner Botanical Sprigs */}
      <EucalyptusBranch className="animate-sway absolute -top-6 -left-8 w-40 sm:w-64 md:w-72 opacity-80 pointer-events-none" />
      <EucalyptusBranch
        flip
        className="animate-sway absolute -top-6 -right-8 w-40 sm:w-64 md:w-72 opacity-80 pointer-events-none"
      />

      {/* Main Pointed-Arch Stationery Frame */}
      <div className="relative z-20 w-full max-w-2xl mx-auto my-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={isOpened ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.97 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full sm:min-h-[72svh] flex flex-col justify-center bg-[#FFFDF9]/92 backdrop-blur-md border border-[#A67C37]/50 rounded-t-[9rem] sm:rounded-t-[16rem] rounded-b-3xl px-5 sm:px-12 pt-10 sm:pt-20 pb-7 sm:pb-16 shadow-[0_24px_70px_-20px_rgba(13,31,22,0.2)] text-center"
        >
          {/* Inner Arch Line */}
          <div className="absolute inset-2.5 sm:inset-4 border border-[#1E4731]/25 rounded-t-[8.25rem] sm:rounded-t-[15rem] rounded-b-2xl pointer-events-none" />

          <div className="relative z-10 space-y-2.5 sm:space-y-5">
            {/* Bismillah Arabic */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.85, delay: 0.3 }}
              className="font-arabic text-xl sm:text-4xl md:text-5xl text-[#0D1F16] font-bold leading-relaxed"
            >
              {weddingData.bismillah.arabic}
            </motion.p>

            {/* Bismillah Translation */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.85, delay: 0.42 }}
              className="font-editorial italic text-[11px] sm:text-base text-[#1E3528] font-medium max-w-md mx-auto"
            >
              "{weddingData.bismillah.translation}"
            </motion.p>

            <BotanicalDivider className="py-0.5 sm:py-1" />

            {/* Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isOpened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, delay: 0.52 }}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#DFF0E5] border border-[#2E5E43]/35"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#8C6220]" />
              <span className="font-ui text-[9.5px] sm:text-xs font-bold uppercase tracking-[0.24em] sm:tracking-[0.26em] text-[#0D1F16]">
                The Wedding Celebration Of
              </span>
            </motion.div>

            {/* Couple Names */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.95, delay: 0.62 }}
              className="space-y-0.5 sm:space-y-2 pt-0.5 sm:pt-1"
            >
              <h1 className="font-script-botanical text-[2.65rem] sm:text-7xl md:text-[5.25rem] text-[#0D1F16] leading-[1.12] font-normal">
                {weddingData.couple.groom}
              </h1>
              <p className="font-editorial italic text-lg sm:text-2xl text-[#8C6220] font-semibold tracking-widest">
                &amp;
              </p>
              <h2 className="font-script-botanical text-[2.65rem] sm:text-7xl md:text-[5.25rem] text-[#0D1F16] leading-[1.12] font-normal">
                {weddingData.couple.bride}
              </h2>
            </motion.div>

            {/* Date Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.85, delay: 0.78 }}
              className="pt-1.5 sm:pt-3"
            >
              <div className="inline-flex flex-col sm:flex-row items-center gap-1 sm:gap-4 px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl bg-[#F5ECD9] border border-[#A67C37]/45">
                <span className="font-editorial text-xs sm:text-lg font-bold tracking-[0.14em] uppercase text-[#0D1F16]">
                  Sunday • 13 December 2026
                </span>
                <span className="hidden sm:inline text-[#8C6220] font-bold">•</span>
                <span className="font-ui text-[10px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-[#1E3528]">
                  {weddingData.date.hijri}
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Elegant Botanical Scroll-Down Cue */}
      <motion.button
        type="button"
        onClick={scrollToNext}
        initial={{ opacity: 0, y: 12 }}
        animate={
          isOpened && showScrollCue
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 12, pointerEvents: 'none' }
        }
        transition={{ duration: 0.6, delay: isOpened ? 0.95 : 0 }}
        aria-label="Scroll down to view wedding details"
        className="relative z-20 mt-3 sm:mt-5 flex flex-col items-center gap-2 group cursor-pointer focus:outline-none"
      >
        <span className="inline-flex items-center gap-2.5 text-[#0D1F16]">
          <span className="h-[1px] w-7 sm:w-10 bg-gradient-to-r from-transparent to-[#8C6220]" />
          <span className="font-editorial italic text-sm sm:text-base font-semibold tracking-wide text-[#0D1F16] group-hover:text-[#8C6220] transition-colors">
            Scroll for Details
          </span>
          <span className="h-[1px] w-7 sm:w-10 bg-gradient-to-l from-transparent to-[#8C6220]" />
        </span>

        {/* Embossed Gold Medallion with Cascading Chevrons */}
        <span className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFFDF8] border border-[#A67C37]/75 shadow-[0_6px_18px_-4px_rgba(13,31,22,0.22)] group-hover:bg-[#F5ECD9] transition-colors">
          <motion.span
            animate={{ scale: [1, 1.32, 1], opacity: [0.55, 0, 0.55] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full border border-[#A67C37]/70 pointer-events-none"
          />
          <motion.span
            animate={{ y: [-1.5, 2.5, -1.5] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center -space-y-2.5"
          >
            <ChevronDown className="w-3.5 h-3.5 text-[#8C6220]/70" strokeWidth={2.2} />
            <ChevronDown className="w-3.5 h-3.5 text-[#0D1F16]" strokeWidth={2.2} />
          </motion.span>
        </span>
      </motion.button>
    </section>
  );
};
