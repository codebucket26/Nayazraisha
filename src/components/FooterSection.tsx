import React from 'react';
import { motion } from 'motion/react';
import { weddingData } from '../data/weddingData';
import { TopDiamondCluster } from './T10Ornaments';
import { CardButterflyBurst } from './RedButterflies';

export const FooterSection: React.FC = () => {
  return (
    <footer className="pt-10 relative z-20">
      {/* Circular Smoked-Pearl Frosted "Thank You" Medallion with Staggered Inner Bloom (00:40–00:44 in video) */}
      <div className="relative px-4 pb-12 sm:pb-16 flex justify-center overflow-hidden">
        <CardButterflyBurst variant="center" />
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full flex flex-col items-center justify-center px-7 sm:px-12 text-center border border-white/65 shadow-[0_22px_55px_rgba(36,8,11,0.14)] backdrop-blur-md"
          style={{
            background:
              'radial-gradient(circle at 50% 24%, rgba(226, 222, 222, 0.72) 0%, rgba(164, 158, 158, 0.68) 56%, rgba(132, 125, 125, 0.74) 100%)',
          }}
        >
          {/* Step 1 (00:41): Heading + Blessing + WITH LOVE */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="flex flex-col items-center"
          >
            <h2 className="font-t10-heading text-4xl sm:text-5xl text-[#6E141A] font-semibold">
              Thank You
            </h2>

            <TopDiamondCluster withLines className="my-2.5 sm:my-3" />

            <p className="font-t10-body text-xs sm:text-sm text-white leading-relaxed max-w-xs drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]">
              We warmly welcome you to celebrate with us. Your presence, prayers, and heartfelt
              duas will make our day truly complete.
            </p>

            <p className="font-t10-engraved text-[8.5px] sm:text-[9.5px] tracking-[0.26em] uppercase text-[#F5E6C4] mt-4 sm:mt-5">
              With Love,
            </p>
          </motion.div>

          {/* Step 2 (00:42): Couple Calligraphy + BEST WISHES FROM */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.7 }}
            className="flex flex-col items-center"
          >
            <p className="font-t10-calligraphy text-3xl sm:text-4xl text-white leading-tight mt-0.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
              {weddingData.couple.groomShort} &amp; {weddingData.couple.brideShort}
            </p>

            <p className="font-t10-engraved text-[8.5px] sm:text-[9.5px] tracking-[0.24em] uppercase text-[#F5E6C4] mt-3 sm:mt-4">
              Best Wishes From
            </p>
          </motion.div>

          {/* Step 3 (00:43): Hosts & Family */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 1.05 }}
            className="font-t10-serif italic text-xs sm:text-sm text-white mt-0.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]"
          >
            {weddingData.hosts.names} &amp; Family
          </motion.p>
        </motion.div>
      </div>

      {/* Bottom Full-Width Deep Maroon Bar */}
      <div className="w-full bg-[#220608] py-3.5 px-4 text-center border-t border-[#8C6D32]/30">
        <p className="font-t10-engraved text-[8.5px] sm:text-[9.5px] tracking-[0.26em] uppercase text-[#C9B79C]">
          Jazak Allahu Khairan •{' '}
          <span className="text-[#EAD7AE] border-b border-[#B59866]/70 pb-0.5">
            {weddingData.couple.groomShort} &amp; {weddingData.couple.brideShort}
          </span>
        </p>
      </div>
    </footer>
  );
};
