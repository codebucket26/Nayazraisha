import React from 'react';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { DiamondLineDivider, TopDiamondCluster } from './T10Ornaments';
import { CardButterflyBurst } from './RedButterflies';

interface FloatingHeartSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  filled: boolean;
  delay: number;
  duration: number;
  driftX: number;
}

// Floating crimson & outlined hearts across Meet the Couple (00:24–00:25 in video)
const COUPLE_HEARTS: FloatingHeartSpec[] = [
  { id: 1, left: '16%', top: '26%', size: 12, filled: false, delay: 0.2, duration: 4.6, driftX: -8 },
  { id: 2, left: '28%', top: '68%', size: 10, filled: true, delay: 0.9, duration: 5.2, driftX: 10 },
  { id: 3, left: '36%', top: '34%', size: 14, filled: false, delay: 1.5, duration: 4.8, driftX: -6 },
  { id: 4, left: '44%', top: '18%', size: 9, filled: true, delay: 0.4, duration: 4.4, driftX: 8 },
  { id: 5, left: '56%', top: '28%', size: 13, filled: false, delay: 1.1, duration: 5.0, driftX: 10 },
  { id: 6, left: '65%', top: '42%', size: 10, filled: true, delay: 1.9, duration: 4.5, driftX: -10 },
  { id: 7, left: '74%', top: '24%', size: 12, filled: false, delay: 0.6, duration: 5.3, driftX: 6 },
  { id: 8, left: '84%', top: '32%', size: 9, filled: true, delay: 1.3, duration: 4.7, driftX: -8 },
  { id: 9, left: '22%', top: '86%', size: 13, filled: false, delay: 0.7, duration: 5.1, driftX: 9 },
  { id: 10, left: '38%', top: '76%', size: 10, filled: true, delay: 1.7, duration: 4.6, driftX: -7 },
  { id: 11, left: '54%', top: '88%', size: 14, filled: false, delay: 0.3, duration: 5.4, driftX: 8 },
  { id: 12, left: '68%', top: '74%', size: 11, filled: false, delay: 1.2, duration: 4.9, driftX: -9 },
  { id: 13, left: '81%', top: '82%', size: 9, filled: true, delay: 2.1, duration: 4.5, driftX: 7 },
  { id: 14, left: '48%', top: '54%', size: 11, filled: false, delay: 0.8, duration: 4.8, driftX: -6 },
];

export const HostsAndCoupleSection: React.FC = () => {
  return (
    <section id="meet-the-couple" className="py-8 sm:py-12 px-3 sm:px-6 relative z-20 overflow-hidden">
      <div className="max-w-5xl mx-auto space-y-8 sm:space-y-10 relative">
        {/* Delicate Floating Solid & Outlined Hearts Overlay (matching 00:24–00:25 in video) */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-30 overflow-visible">
          {COUPLE_HEARTS.map((h) => (
            <motion.svg
              key={h.id}
              width={h.size}
              height={h.size}
              viewBox="0 0 24 24"
              style={{ left: h.left, top: h.top }}
              initial={{ opacity: 0, y: 14, x: 0, scale: 0.8 }}
              whileInView={{
                opacity: [0, 0.72, 0.55, 0],
                y: [14, -22, -54],
                x: [0, h.driftX * 0.5, h.driftX],
                scale: [0.8, 1.05, 0.9],
              }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{
                duration: h.duration,
                delay: h.delay,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              className="absolute"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill={h.filled ? '#8E161D' : 'none'}
                stroke="#78171E"
                strokeWidth={h.filled ? '0' : '1.6'}
              />
            </motion.svg>
          ))}
        </div>

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-2"
        >
          <TopDiamondCluster />
          <h2 className="font-t10-heading text-4xl sm:text-5xl text-[#6E141A] font-semibold">
            Meet the Couple
          </h2>
          <DiamondLineDivider />
        </motion.div>

        {/* Staggered Frosted Glass Horizontal Bars */}
        <div className="space-y-3 sm:space-y-4">
          {/* Groom Frosted Bar (Slides in from Left) */}
          <div className="relative">
            <CardButterflyBurst variant="left" />
            <motion.div
              initial={{ opacity: 0, x: -56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="t10-frosted-card relative rounded-xl w-[96%] sm:w-[90%] mr-auto min-h-[205px] sm:min-h-[225px] flex items-center justify-center py-6 px-4 sm:px-10 overflow-hidden"
            >
            <span
              aria-hidden="true"
              className="font-t10-calligraphy text-4xl sm:text-6xl text-[#6E141A]/18 absolute top-2 left-3 sm:left-5 select-none pointer-events-none"
            >
              Groom
            </span>

            <img
              src="/t10/groom-sticker.png"
              alt="Groom illustration"
              className="absolute bottom-0 left-0 sm:left-4 h-[155px] sm:h-[205px] w-auto object-contain object-bottom select-none pointer-events-none z-10"
            />

            <div className="relative z-20 text-center pl-24 sm:pl-0 space-y-1">
              <h3 className="font-t10-calligraphy text-3xl sm:text-4xl text-[#1A1212] leading-tight">
                {weddingData.couple.groom}
              </h3>
              <p className="font-t10-engraved text-[9px] tracking-[0.22em] uppercase text-[#6E5A4F]">
                S/O
              </p>
              <p className="font-t10-body text-sm sm:text-base text-[#3D2E2E] font-medium leading-snug">
                {weddingData.hosts.names}
              </p>
              <p className="font-t10-body text-xs sm:text-sm text-[#5C4949] leading-snug">
                {weddingData.couple.groomLineage}
              </p>
              <p className="inline-flex items-center justify-center gap-1 font-t10-body italic text-xs sm:text-sm text-[#6E141A] pt-0.5">
                <MapPin className="w-3 h-3 text-[#78171E] shrink-0" />
                <span>{weddingData.hosts.address}</span>
              </p>
            </div>
          </motion.div>
          </div>

          {/* Center Gold Ampersand */}
          <div className="text-center py-0.5">
            <span className="font-t10-serif italic text-3xl sm:text-4xl text-[#9C7C44] select-none">
              &amp;
            </span>
          </div>

          {/* Bride Frosted Bar (Slides in from Right) */}
          <div className="relative">
            <CardButterflyBurst variant="right" />
            <motion.div
              initial={{ opacity: 0, x: 56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="t10-frosted-card relative rounded-xl w-[96%] sm:w-[90%] ml-auto min-h-[205px] sm:min-h-[225px] flex items-center justify-center py-6 px-4 sm:px-10 overflow-hidden"
            >
            <span
              aria-hidden="true"
              className="font-t10-calligraphy text-4xl sm:text-6xl text-[#6E141A]/18 absolute top-2 right-3 sm:right-5 select-none pointer-events-none"
            >
              Bride
            </span>

            <img
              src="/t10/bride-sticker.png"
              alt="Bride illustration"
              className="absolute bottom-0 right-0 sm:right-4 h-[160px] sm:h-[208px] w-auto object-contain object-bottom select-none pointer-events-none z-10"
            />

            <div className="relative z-20 text-center pr-24 sm:pr-0 space-y-1">
              <h3 className="font-t10-calligraphy text-3xl sm:text-4xl text-[#1A1212] leading-tight">
                {weddingData.couple.bride}
              </h3>
              <p className="font-t10-engraved text-[9px] tracking-[0.22em] uppercase text-[#6E5A4F]">
                D/O
              </p>
              <p className="font-t10-body text-sm sm:text-base text-[#3D2E2E] font-medium leading-snug">
                Mrs. & Mr. Ismail K.A Kannangar
              </p>
              <p className="inline-flex items-center justify-center gap-1 font-t10-body italic text-xs sm:text-sm text-[#6E141A] pt-0.5">
                <MapPin className="w-3 h-3 text-[#78171E] shrink-0" />
                <span>Baithu Thwaiba, Kannangar Bypass</span>
              </p>
            </div>
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
