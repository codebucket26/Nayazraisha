import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface EnvelopeIntroGateProps {
  onBegin: () => void;
  onComplete: () => void;
}

export const EnvelopeIntroGate: React.FC<EnvelopeIntroGateProps> = ({
  onBegin,
  onComplete,
}) => {
  const [stage, setStage] = useState<'closed' | 'playing' | 'done'>('closed');
  const [showMonogram, setShowMonogram] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);
  const holdTimerRef = useRef<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    if (stage !== 'done') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [stage]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current);
      }
    };
  }, []);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setStage('done');
    onComplete();
  };

  const handleVideoEndHold = () => {
    if (completedRef.current || holdTimerRef.current !== null) return;
    setShowMonogram(true);
    // Hold on the final opened rose-heart frame for 1.65s so guests admire the glowing "N & R" monogram
    holdTimerRef.current = window.setTimeout(() => {
      finishIntro();
    }, 1650);
  };

  const handleTapToBegin = () => {
    if (stage !== 'closed') return;

    // 1. Start wedding song immediately inside user tap gesture
    onBegin();
    setStage('playing');

    // 2. Play the full-bleed envelope -> rose-burst -> 3D rose-heart video
    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.play().catch(() => {
        setShowMonogram(true);
        window.setTimeout(finishIntro, 4500);
      });
    } else {
      setShowMonogram(true);
      window.setTimeout(finishIntro, 4500);
    }
  };

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          key="t10-envelope-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleTapToBegin}
          className="fixed inset-0 z-50 bg-[#180406] overflow-hidden cursor-pointer select-none flex items-center justify-center"
        >
          {/* Preloaded HD Rose-Heart Opening Video */}
          <video
            ref={videoRef}
            src="/t10/intro-roses.mp4"
            poster="/t10/intro-poster.jpg"
            playsInline
            muted
            preload="auto"
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              // Reveal "N & R" right as the roses open fully into the floating 3D rose heart (~2.85s)
              if (v.currentTime >= 2.85 && !showMonogram) {
                setShowMonogram(true);
              }
            }}
            onEnded={handleVideoEndHold}
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />

          {/* Luminous Golden "N & R" Monogram in the Sparkle Gap Between the Opened Roses */}
          <AnimatePresence>
            {showMonogram && stage === 'playing' && (
              <motion.div
                key="roses-nr-monogram"
                initial={{ opacity: 0, scale: 0.84 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.06 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-[47%] -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none px-4"
              >
                {/* Soft Warm Golden Fairy-Light Halo Behind Letters */}
                <div
                  aria-hidden="true"
                  className="absolute w-52 h-24 sm:w-72 sm:h-32 rounded-full bg-radial from-[#FFE6A3]/35 via-[#D49B38]/12 to-transparent blur-xl"
                />

                <div className="relative flex items-baseline justify-center gap-3 sm:gap-5 drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]">
                  <motion.span
                    initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.75, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="font-t10-serif italic font-semibold text-5xl sm:text-7xl md:text-[5.25rem] bg-gradient-to-b from-[#FFF9E2] via-[#F3D58D] to-[#C8963E] bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,222,145,0.65)]"
                  >
                    N
                  </motion.span>

                  <motion.span
                    initial={{ opacity: 0, scale: 0.7, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="font-t10-calligraphy text-4xl sm:text-5xl md:text-6xl bg-gradient-to-b from-[#FFF9E2] via-[#EBC878] to-[#B8842F] bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(255,222,145,0.6)]"
                  >
                    &amp;
                  </motion.span>

                  <motion.span
                    initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="font-t10-serif italic font-semibold text-5xl sm:text-7xl md:text-[5.25rem] bg-gradient-to-b from-[#FFF9E2] via-[#F3D58D] to-[#C8963E] bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,222,145,0.65)]"
                  >
                    R
                  </motion.span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Seamless Closed Envelope Poster Layer before tap */}
          <AnimatePresence>
            {stage === 'closed' && (
              <motion.img
                key="intro-poster-img"
                src="/t10/intro-poster.jpg"
                alt="Embossed cream wedding envelope sealed with a red velvet heart"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              />
            )}
          </AnimatePresence>

          {/* Center "TAP TO BEGIN" Pill Button */}
          <AnimatePresence>
            {stage === 'closed' && (
              <motion.button
                key="tap-to-begin-btn"
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.35 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleTapToBegin();
                }}
                className="relative z-20 mt-4 sm:mt-6 px-6 py-2 rounded-full bg-[#4A4139]/92 hover:bg-[#3A322B] border border-[#C7AE7B]/45 shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-xs cursor-pointer"
              >
                <span className="font-t10-engraved text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-[#D7BC84]">
                  Tap to Begin
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
