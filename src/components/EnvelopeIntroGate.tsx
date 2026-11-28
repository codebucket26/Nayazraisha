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
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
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
    holdTimerRef.current = window.setTimeout(() => {
      finishIntro();
    }, 1750);
  };

  const handleTapToBegin = () => {
    if (stage !== 'closed') return;

    onBegin();
    setStage('playing');

    const vid = videoRef.current;
    const bgVid = bgVideoRef.current;
    if (bgVid) {
      bgVid.currentTime = 0;
      bgVid.play().catch(() => {});
    }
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
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleTapToBegin}
          className="fixed inset-0 z-50 bg-[#2A080C] overflow-hidden cursor-pointer select-none flex items-center justify-center"
        >
          {/* Soft Ambient Crimson-Satin & Candlelight Backdrop on Widescreen Desktops */}
          <div aria-hidden="true" className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none">
            <img
              src="/t10/intro-poster.jpg"
              alt=""
              className={`absolute inset-0 w-full h-full object-cover scale-110 blur-2xl brightness-75 transition-opacity duration-500 ${
                stage === 'closed' ? 'opacity-80' : 'opacity-0'
              }`}
            />
            <video
              ref={bgVideoRef}
              src="/t10/intro-roses.mp4"
              playsInline
              muted
              preload="auto"
              className={`absolute inset-0 w-full h-full object-cover scale-110 blur-2xl brightness-75 transition-opacity duration-500 ${
                stage === 'playing' ? 'opacity-80' : 'opacity-0'
              }`}
            />
            <div className="absolute inset-0 bg-radial from-transparent via-[#2A080C]/25 to-[#1A0407]/75" />
          </div>

          {/* Native Un-Zoomed 9:16 Crisp Portrait Stage (full-bleed on mobile, uncropped full height on desktop) */}
          <div className="relative w-full h-full md:w-auto md:h-full md:aspect-[9/16] flex items-center justify-center overflow-hidden md:[mask-image:linear-gradient(90deg,transparent_0%,black_5%,black_95%,transparent_100%)]">
            {/* Native Crisp Opening Video */}
            <video
              ref={videoRef}
              src="/t10/intro-roses.mp4"
              poster="/t10/intro-poster.jpg"
              playsInline
              muted
              preload="auto"
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (v.currentTime >= 3.15 && !showMonogram) {
                  setShowMonogram(true);
                }
              }}
              onEnded={handleVideoEndHold}
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none [transform:translateZ(0)]"
            />

            {/* Crisp Champagne-Gold "N & R" Monogram in the Sparkle Gap Between Floating Rose Heart & Rose Dome */}
            <AnimatePresence>
              {showMonogram && stage === 'playing' && (
                <motion.div
                  key="roses-nr-monogram"
                  initial={{ opacity: 0, y: 8, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-0 top-[52%] -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none px-4"
                >
                  <div className="flex items-center justify-center gap-3.5 sm:gap-5 drop-shadow-[0_4px_16px_rgba(20,3,5,0.85)]">
                    <motion.span
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                      className="font-t10-engraved font-semibold text-5xl sm:text-7xl bg-gradient-to-b from-[#FFFDF2] via-[#F5DC9C] to-[#C89B45] bg-clip-text text-transparent tracking-wider"
                    >
                      N
                    </motion.span>

                    <motion.span
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="font-t10-serif italic text-3xl sm:text-5xl bg-gradient-to-b from-[#FFFDF2] via-[#EBC878] to-[#B88935] bg-clip-text text-transparent"
                    >
                      &amp;
                    </motion.span>

                    <motion.span
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="font-t10-engraved font-semibold text-5xl sm:text-7xl bg-gradient-to-b from-[#FFFDF2] via-[#F5DC9C] to-[#C89B45] bg-clip-text text-transparent tracking-wider"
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
                  transition={{ duration: 0.2 }}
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
                  exit={{ opacity: 0, scale: 0.92 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTapToBegin();
                  }}
                  className="relative z-20 mt-6 sm:mt-8 px-6 py-2 rounded-full bg-[#4A4139]/92 hover:bg-[#3A322B] border border-[#C7AE7B]/45 shadow-[0_10px_28px_rgba(0,0,0,0.45)] cursor-pointer"
                >
                  <span className="font-t10-engraved text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-[#D7BC84]">
                    Tap to Begin
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
