import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, ChevronRight, RotateCcw, Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { RedFiligreeDivider } from './T10Ornaments';
import { CardButterflyBurst, ScratchButterflyBurst } from './RedButterflies';

const RoyalScrollRoller: React.FC = () => (
  <div className="relative flex items-center justify-center w-[238px] sm:w-[264px] h-7 sm:h-8 select-none z-20">
    {/* Left Sculpted Gold Finial Knob */}
    <div className="flex items-center shrink-0">
      <div className="w-2.5 h-2 rounded-l-full bg-gradient-to-b from-[#FFF0B8] via-[#C99B3B] to-[#6E4D12] shadow-sm" />
      <div className="w-2 h-4 rounded-xs bg-gradient-to-b from-[#F9E498] via-[#B8892D] to-[#5E400D]" />
      <div className="w-2.5 h-7 sm:h-8 rounded-sm bg-gradient-to-b from-[#FFF3C4] via-[#CFA243] to-[#694910] border-x border-[#5A3C0B]/40 shadow-md" />
    </div>

    {/* Main Cylindrical Crimson Lacquer Roller with Gold Center Filigree */}
    <div className="relative flex-1 h-6 sm:h-7 bg-gradient-to-b from-[#D62828] via-[#9E1116] to-[#4A0508] border-y border-[#7A0B10] shadow-[0_6px_14px_rgba(36,8,11,0.42)] flex items-center justify-center overflow-hidden">
      <div className="absolute top-0.5 inset-x-0 h-1 bg-gradient-to-r from-white/15 via-white/35 to-white/15 pointer-events-none" />
      <div className="absolute left-2 inset-y-0 w-1 bg-gradient-to-b from-[#F9E498] via-[#C49638] to-[#694910]" />
      <div className="absolute right-2 inset-y-0 w-1 bg-gradient-to-b from-[#F9E498] via-[#C49638] to-[#694910]" />

      <svg width="96" height="22" viewBox="0 0 96 22" fill="none" aria-hidden="true">
        <path
          d="M48 3 C43 3 41 8 36 9 C30 10 26 6 20 8 C16 9.5 18 14 23 13 C28 12 31 15 37 16 C42 17 45 19 48 19 C51 19 54 17 59 16 C65 15 68 12 73 13 C78 14 80 9.5 76 8 C70 6 66 10 60 9 C55 8 53 3 48 3 Z"
          fill="url(#rollerGold)"
          stroke="#5E400D"
          strokeWidth="0.5"
        />
        <circle cx="48" cy="11" r="2.6" fill="#FFF3C4" />
        <circle cx="33" cy="11" r="1.5" fill="#F9E498" />
        <circle cx="63" cy="11" r="1.5" fill="#F9E498" />
        <defs>
          <linearGradient id="rollerGold" x1="0" y1="0" x2="0" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF2BE" />
            <stop offset="50%" stopColor="#D1A23E" />
            <stop offset="100%" stopColor="#7A5614" />
          </linearGradient>
        </defs>
      </svg>
    </div>

    {/* Right Sculpted Gold Finial Knob */}
    <div className="flex items-center shrink-0">
      <div className="w-2.5 h-7 sm:h-8 rounded-sm bg-gradient-to-b from-[#FFF3C4] via-[#CFA243] to-[#694910] border-x border-[#5A3C0B]/40 shadow-md" />
      <div className="w-2 h-4 rounded-xs bg-gradient-to-b from-[#F9E498] via-[#B8892D] to-[#5E400D]" />
      <div className="w-2.5 h-2 rounded-r-full bg-gradient-to-b from-[#FFF0B8] via-[#C99B3B] to-[#6E4D12] shadow-sm" />
    </div>
  </div>
);

export const LoveStoryScratchSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [hasStartedScratching, setHasStartedScratching] = useState(false);
  const isDrawingRef = useRef(false);
  const revealedRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const strokeStepsRef = useRef(0);

  const CARD_W = 186;
  const CARD_H = 238;

  const paintScratchFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = CARD_W * dpr;
    canvas.height = CARD_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Dark charcoal metallic foil matching Screenshot 4 & 00:17 in video
    const grad = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
    grad.addColorStop(0, '#3A3A3E');
    grad.addColorStop(0.5, '#1E1E21');
    grad.addColorStop(1, '#353539');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    // Subtle metallic diagonal sheen
    const sheen = ctx.createLinearGradient(0, 0, CARD_W, CARD_H * 0.6);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0.11)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    // Inner antique-gold rectangle frame
    ctx.strokeStyle = '#D4B46A';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(18, 18, CARD_W - 36, CARD_H - 36);

    // Crisp "SCRATCH HERE" text painted onto the foil so it erases naturally under the finger
    ctx.fillStyle = '#F5F1EB';
    ctx.font = '500 13px Cinzel, Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('S C R A T C H', CARD_W / 2, CARD_H / 2 - 4);
    ctx.fillText('H E R E', CARD_W / 2, CARD_H / 2 + 16);
  }, []);

  useEffect(() => {
    paintScratchFoil();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!revealedRef.current && strokeStepsRef.current === 0) {
          paintScratchFoil();
        }
      });
    }
  }, [paintScratchFoil]);

  const resetScratchCard = () => {
    revealedRef.current = false;
    strokeStepsRef.current = 0;
    lastPosRef.current = null;
    setHasStartedScratching(false);
    setIsRevealed(false);
    paintScratchFoil();
  };

  const scratchAt = (clientX: number, clientY: number) => {
    if (revealedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!hasStartedScratching) {
      setHasStartedScratching(true);
    }

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * CARD_W;
    const y = ((clientY - rect.top) / rect.height) * CARD_H;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 30;

    ctx.beginPath();
    if (lastPosRef.current) {
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, 15, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPosRef.current = { x, y };
    strokeStepsRef.current += 1;

    // Require genuine back-and-forth scratching (>= 14 move steps & >= 52% cleared)
    // so guests enjoy seeing the crimson date peek through before the full reveal!
    if (strokeStepsRef.current >= 14 && strokeStepsRef.current % 4 === 0) {
      const dpr = window.devicePixelRatio || 1;
      const img = ctx.getImageData(0, 0, CARD_W * dpr, CARD_H * dpr).data;
      let cleared = 0;
      const totalSamples = Math.floor(img.length / 64);
      for (let i = 3; i < img.length; i += 64) {
        if (img[i] < 128) cleared++;
      }
      if (cleared / totalSamples > 0.52) {
        revealedRef.current = true;
        setIsRevealed(true);
      }
    }
  };

  const handleAddToCalendar = () => {
    const nikah = weddingData.venues[0];
    const reception = weddingData.venues[1];
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      `${weddingData.couple.groom} & ${weddingData.couple.bride} - Wedding`
    )}&dates=${weddingData.date.calendarStartUtc}/${weddingData.date.calendarEndUtc}&details=${encodeURIComponent(
      `Nikah: ${nikah.time} at ${nikah.venueName}, ${nikah.addressLine}\nReception: ${reception.time} at ${reception.venueName}, ${reception.addressLine}`
    )}&location=${encodeURIComponent(`${nikah.venueName}, ${nikah.addressLine}`)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="love-story" className="py-16 sm:py-24 px-4 relative z-20 text-center">
      <div className="max-w-xl mx-auto space-y-14 sm:space-y-16">
        {/* Top "A Love Story / Two Hearts, One Celebration" Block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
          className="space-y-3"
        >
          <RedFiligreeDivider />

          <p className="font-t10-calligraphy text-2xl sm:text-3xl text-[#8C6D32] pt-1">
            A Love Story
          </p>

          <h2 className="font-t10-serif italic text-3xl sm:text-5xl text-[#73171D] leading-[1.18] font-medium">
            Two Hearts,
            <br />
            One
            <br />
            Celebration
          </h2>

          <RedFiligreeDivider flip className="pt-1" />
        </motion.div>

        {/* "Save the Date" + Interactive Royal Crimson Scratch Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="relative flex flex-col items-center"
        >
          <CardButterflyBurst variant="center" />
          <ScratchButterflyBurst active={isRevealed} />

          <h3 className="font-t10-signature text-5xl sm:text-6xl text-[#3A3232] mb-5 select-none">
            Save the Date
          </h3>

          {/* Royal Scroll Assembly */}
          <div className="inline-flex flex-col items-center drop-shadow-[0_18px_28px_rgba(36,8,11,0.22)]">
            <RoyalScrollRoller />

            <div
              style={{ width: CARD_W, height: CARD_H }}
              className="relative overflow-hidden bg-gradient-to-b from-[#6B0B0F] via-[#9E141A] to-[#60090D] shadow-inner select-none"
            >
              {/* Gold Filigree Vertical Borders inside Revealed Crimson Scroll */}
              <div
                aria-hidden="true"
                className="absolute inset-y-2 left-2.5 w-3 border-l border-[#E5C67B]/70 pointer-events-none flex flex-col justify-between py-1"
              >
                {Array.from({ length: 8 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="block w-2 h-3 rounded-r-full border border-l-0 border-[#E5C67B]/65"
                  />
                ))}
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-y-2 right-2.5 w-3 border-r border-[#E5C67B]/70 pointer-events-none flex flex-col justify-between py-1 items-end"
              >
                {Array.from({ length: 8 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="block w-2 h-3 rounded-l-full border border-r-0 border-[#E5C67B]/65"
                  />
                ))}
              </div>

              {/* Revealed Wedding Date Content Underneath the Foil */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-[#FAF3E3]">
                <span className="font-t10-engraved text-[11px] tracking-[0.24em] uppercase text-[#F3DFA8]">
                  December
                </span>
                <span className="font-t10-serif text-5xl font-semibold leading-none my-2 text-white drop-shadow-xs">
                  13
                </span>
                <span className="font-t10-engraved text-xs tracking-[0.26em] text-[#F3DFA8]">
                  2026
                </span>
                <span className="font-t10-engraved text-[10px] tracking-[0.2em] text-[#FAF3E3]/95 mt-3">
                  11:00 AM
                </span>
              </div>

              {/* Interactive Dark Metallic "SCRATCH HERE" Foil Canvas */}
              <canvas
                ref={canvasRef}
                onPointerDown={(e) => {
                  isDrawingRef.current = true;
                  lastPosRef.current = null;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (!isDrawingRef.current) return;
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  isDrawingRef.current = false;
                  lastPosRef.current = null;
                }}
                onPointerCancel={() => {
                  isDrawingRef.current = false;
                  lastPosRef.current = null;
                }}
                className={`absolute inset-0 z-10 w-full h-full touch-none cursor-grab active:cursor-grabbing transition-opacity duration-700 ${
                  isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              />

              {/* Subtle Animated Shimmer Sweep Across Unscratched Foil */}
              {!hasStartedScratching && !isRevealed && (
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ['-120%', '180%'] }}
                  transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }}
                  className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/14 to-transparent skew-x-[-20deg] z-20 pointer-events-none"
                />
              )}
            </div>

            <RoyalScrollRoller />
          </div>

          {/* Interactive Prompt Before Scratching -> "ADD TO CALENDAR" + "Scratch Again" After Reveal */}
          <div className="min-h-[68px] mt-6 flex flex-col items-center justify-center gap-2.5">
            <AnimatePresence mode="wait">
              {isRevealed ? (
                <motion.div
                  key="revealed-actions"
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center gap-2.5"
                >
                  <button
                    type="button"
                    onClick={handleAddToCalendar}
                    className="inline-flex items-center gap-3 pl-2.5 pr-4 py-2 rounded-full bg-white/80 hover:bg-white border border-[#C9B38C]/65 shadow-[0_10px_24px_rgba(36,8,11,0.1)] backdrop-blur-md cursor-pointer transition-colors"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#78171E] text-white flex items-center justify-center shrink-0">
                      <Calendar className="w-3 h-3" />
                    </span>
                    <span className="font-t10-engraved text-[9.5px] sm:text-[10px] tracking-[0.2em] uppercase text-[#3B1014] font-medium">
                      Add to Calendar
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#78171E]" />
                  </button>

                  <button
                    type="button"
                    onClick={resetScratchCard}
                    className="inline-flex items-center gap-1.5 font-t10-body italic text-xs text-[#6E5656] hover:text-[#78171E] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Scratch again</span>
                  </button>
                </motion.div>
              ) : (
                <motion.p
                  key="scratch-hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="inline-flex items-center gap-1.5 font-t10-body italic text-xs sm:text-sm text-[#5C4444]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#9C7C44]" />
                  <span>Rub across the dark card above to scratch &amp; reveal the date</span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
