import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { weddingData } from '../data/weddingData';
import { DiamondLineDivider } from './T10Ornaments';
import { CardButterflyBurst } from './RedButterflies';

export const CountdownBanner: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(weddingData.date.targetIso).getTime();

    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };

    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="py-12 sm:py-20 px-3 sm:px-6 relative z-20 text-center">
      <div className="relative max-w-5xl mx-auto space-y-7 sm:space-y-8">
        <CardButterflyBurst variant="left" />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="space-y-2"
        >
          <DiamondLineDivider />
          <h2 className="font-t10-heading text-4xl sm:text-5xl text-[#6E141A] font-semibold">
            Counting the Days
          </h2>
          <DiamondLineDivider />
        </motion.div>

        {/* Left-to-Right Sequential Card Deal (matching 00:37–00:39 in video) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, x: -34, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="t10-frosted-card relative rounded-lg py-5 sm:py-6 px-4 border border-[#C9B38C]/60"
            >
              <span className="absolute top-1.5 left-1.5 w-2 h-2 border-t border-l border-[#A8884E]/75 pointer-events-none" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 border-t border-r border-[#A8884E]/75 pointer-events-none" />
              <span className="absolute bottom-1.5 left-1.5 w-2 h-2 border-b border-l border-[#A8884E]/75 pointer-events-none" />
              <span className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r border-[#A8884E]/75 pointer-events-none" />

              <span className="block font-t10-serif text-3xl sm:text-4xl font-semibold text-[#73171D] leading-none">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="block font-t10-engraved text-[8.5px] sm:text-[9px] tracking-[0.22em] uppercase text-[#6E5A4F] mt-2">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="space-y-1 pt-1"
        >
          <p className="font-t10-serif text-sm sm:text-base text-[#5C4433] font-medium">
            Sunday, 13 December 2026
          </p>
          <p className="font-t10-serif text-xs sm:text-sm text-[#5C4433]">
            11:00 AM • {weddingData.date.hijri}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
