import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { weddingData } from '../data/weddingData';
import { EucalyptusBranch } from './BotanicalArtwork';

interface BotanicalGateModalProps {
  onOpen: () => void;
}

const fireBotanicalConfetti = () => {
  const colors = ['#4D6B57', '#87A08E', '#B8965A', '#E5ECE6', '#FAF7F0', '#D4B475'];
  confetti({
    particleCount: 70,
    spread: 95,
    startVelocity: 40,
    origin: { x: 0.5, y: 0.55 },
    colors,
    ticks: 210,
    gravity: 0.85,
    scalar: 1,
    zIndex: 99999,
  });

  setTimeout(() => {
    confetti({
      particleCount: 45,
      angle: 65,
      spread: 60,
      origin: { x: 0.1, y: 0.8 },
      startVelocity: 50,
      colors,
      ticks: 220,
      gravity: 0.85,
      zIndex: 99999,
    });
    confetti({
      particleCount: 45,
      angle: 115,
      spread: 60,
      origin: { x: 0.9, y: 0.8 },
      startVelocity: 50,
      colors,
      ticks: 220,
      gravity: 0.85,
      zIndex: 99999,
    });
  }, 180);
};

export const BotanicalGateModal: React.FC<BotanicalGateModalProps> = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.body.style.overflow = isOpening ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpening]);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    fireBotanicalConfetti();
    onOpen();
    setTimeout(() => {
      setIsDismissed(true);
    }, 1150);
  };

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      {!isDismissed && (
        <div
          id="botanical-gate-overlay"
          onClick={handleOpen}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden cursor-pointer select-none"
        >
          {/* Left Linen Door Panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: isOpening ? '-102%' : '0%' }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#FBF4E4] via-[#E4F2E8] to-[#F3E3C3] border-r border-[#A67C37]/45 shadow-2xl overflow-hidden"
          >
            <EucalyptusBranch className="absolute -top-6 -left-6 w-48 sm:w-72 opacity-90" />
            <EucalyptusBranch className="absolute -bottom-8 -left-4 w-44 sm:w-64 opacity-75 rotate-90" />
          </motion.div>

          {/* Right Linen Door Panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: isOpening ? '102%' : '0%' }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-[#FBF4E4] via-[#E4F2E8] to-[#F3E3C3] border-l border-[#A67C37]/45 shadow-2xl overflow-hidden"
          >
            <EucalyptusBranch flip className="absolute -top-6 -right-6 w-48 sm:w-72 opacity-90" />
            <EucalyptusBranch flip className="absolute -bottom-8 -right-4 w-44 sm:w-64 opacity-75 -rotate-90" />
          </motion.div>

          {/* Center Invitation Seal Card */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={isOpening ? { opacity: 0, scale: 0.85 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex flex-col items-center text-center px-6"
          >
            <p className="font-ui text-[10px] sm:text-xs uppercase tracking-[0.34em] text-[#1D3B2B] font-bold mb-3">
              Wedding Invitation
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0D1F16] tracking-wide mb-1">
              {weddingData.couple.groomShort} &amp; {weddingData.couple.brideShort}
            </h1>
            <p className="font-ui text-[11px] sm:text-xs tracking-[0.22em] text-[#223F2E] font-semibold uppercase mb-8">
              13 December 2026
            </p>

            {/* Embossed Antique Brass Wax Seal Button */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              onClick={(e) => {
                e.stopPropagation();
                handleOpen();
              }}
              className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-[#1C422E] via-[#10291C] to-[#08170F] text-[#FFFDF8] border-2 border-[#C49A45] shadow-[0_16px_40px_rgba(13,31,22,0.42),0_0_0_6px_rgba(196,154,69,0.22)] flex flex-col items-center justify-center gap-1 cursor-pointer group"
            >
              <span className="absolute inset-2 rounded-full border border-dashed border-[#D7C39B]/60 pointer-events-none" />
              <span className="font-editorial text-2xl sm:text-3xl font-semibold tracking-widest text-[#E8D5AE]">
                {weddingData.couple.monogram}
              </span>
              <span className="font-ui text-[9px] uppercase tracking-[0.26em] text-[#F6F3EC]/90">
                Tap to Open
              </span>
            </motion.button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
