import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { DiamondLineDivider } from './T10Ornaments';

interface HeroArchSectionProps {
  isOpened: boolean;
  showScrollCue: boolean;
}

const CalligraphyReveal: React.FC<{
  text: string;
  active: boolean;
  startDelay: number;
  className?: string;
}> = ({ text, active, startDelay, className = '' }) => {
  const words = text.split(' ');
  let charIndex = 0;

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, wIdx) => {
        const chars = Array.from(word);
        return (
          <React.Fragment key={`${word}-${wIdx}`}>
            <span className="inline-block whitespace-nowrap" aria-hidden="true">
              {chars.map((ch, cIdx) => {
                const idx = charIndex++;
                return (
                  <motion.span
                    key={`${ch}-${cIdx}`}
                    initial={{ opacity: 0, filter: 'blur(6px)', y: 6 }}
                    animate={
                      active
                        ? { opacity: 1, filter: 'blur(0px)', y: 0 }
                        : { opacity: 0, filter: 'blur(6px)', y: 6 }
                    }
                    transition={{
                      duration: 0.5,
                      delay: startDelay + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {ch}
                  </motion.span>
                );
              })}
            </span>
            {wIdx < words.length - 1 && (
              <span aria-hidden="true" className="inline-block whitespace-pre">
                {' '}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </span>
  );
};

export const HeroArchSection: React.FC<HeroArchSectionProps> = ({ isOpened, showScrollCue }) => {
  const scrollToNext = () => {
    const el = document.getElementById('love-story');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-between py-10 sm:py-14 px-4 text-center z-20"
    >
      <div className="h-4" aria-hidden="true" />

      {/* Center Minimalist Burgundy & Gold Sequenced Choreography (00:08–00:14 in video) */}
      <div className="max-w-xl mx-auto my-auto space-y-5 sm:space-y-6">
        {/* Step 1 (00:08): Bismillah + Warm Gold Invitation Lead */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-2"
        >
          <p className="font-arabic text-lg sm:text-2xl text-[#8C6D32] leading-relaxed">
            {weddingData.bismillah.arabic}
          </p>
          <p className="font-t10-body italic text-sm sm:text-base text-[#9A7B42] leading-snug">
            With love and joy,
            <br />
            we invite you to celebrate with us
          </p>
        </motion.div>

        {/* Step 2 (00:09): Top Diamond Divider draws outward */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.3 }}
          animate={isOpened ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.3 }}
          transition={{ duration: 0.75, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <DiamondLineDivider />
        </motion.div>

        {/* Step 3 (00:10–00:11.5): Letter-by-letter Calligraphy Ink Reveal */}
        <div className="py-1 sm:py-2 space-y-1 sm:space-y-2">
          <h1 className="font-t10-calligraphy text-[2.7rem] sm:text-6xl md:text-7xl text-[#6E141A] leading-[1.12] font-normal">
            <CalligraphyReveal
              text={weddingData.couple.groom}
              active={isOpened}
              startDelay={1.15}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isOpened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.55, delay: 1.8 }}
            className="font-t10-serif italic text-2xl sm:text-3xl text-[#8C6D32] py-0.5"
          >
            &amp;
          </motion.p>
          <h2 className="font-t10-calligraphy text-[2.7rem] sm:text-6xl md:text-7xl text-[#6E141A] leading-[1.12] font-normal">
            <CalligraphyReveal
              text={weddingData.couple.bride}
              active={isOpened}
              startDelay={1.95}
            />
          </h2>
        </div>

        {/* Step 2b (00:09): Bottom Diamond Divider draws outward */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.3 }}
          animate={isOpened ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.3 }}
          transition={{ duration: 0.75, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <DiamondLineDivider />
        </motion.div>

        {/* Step 4 & 5 (00:12–00:13): Date first, then Venue */}
        <div className="space-y-2.5 pt-1">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.7, delay: 2.55 }}
            className="space-y-2.5"
          >
            <p className="font-t10-engraved text-xs sm:text-sm tracking-[0.22em] uppercase text-[#9A7B42] font-medium">
              13th December 2026
            </p>
            <div className="w-24 h-[0.8px] bg-[#B59866]/70 mx-auto" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.7, delay: 3.0 }}
            className="font-t10-serif text-xs sm:text-sm tracking-wide text-[#6E141A] font-medium leading-relaxed px-2"
          >
            Masjid Al Ansar, Al Ihsan Campus, DKSC Muloor (Sunnni Center)
          </motion.p>
        </div>
      </div>

      {/* Step 6 (00:14): Subtle Bottom "SCROLL" Indicator */}
      <motion.button
        type="button"
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={
          isOpened && showScrollCue
            ? { opacity: 0.85 }
            : { opacity: 0, pointerEvents: 'none' }
        }
        transition={{ duration: 0.6, delay: isOpened ? 3.4 : 0 }}
        aria-label="Scroll down"
        className="relative z-20 flex flex-col items-center gap-1 cursor-pointer hover:opacity-100 transition-opacity focus:outline-none"
      >
        <motion.span
          animate={{ y: [0, 3.5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center -space-y-2 text-[#4A3535]"
        >
          <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.8} />
          <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.8} />
        </motion.span>
        <span className="font-t10-engraved text-[9px] tracking-[0.28em] uppercase text-[#4A3535]">
          Scroll
        </span>
      </motion.button>
    </section>
  );
};
