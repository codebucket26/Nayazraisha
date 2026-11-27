import React from 'react';
import { motion } from 'motion/react';
import { weddingData } from '../data/weddingData';
import { BotanicalDivider } from './BotanicalArtwork';

export const BlessingSection: React.FC = () => {
  return (
    <section id="blessing" className="py-10 sm:py-16 px-4 relative z-20">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[440px] sm:min-h-[500px] flex flex-col justify-center rounded-3xl sm:rounded-[2.25rem] bg-gradient-to-br from-[#DFEFE4]/92 via-[#FAF3E3]/92 to-[#DAEBE0]/92 backdrop-blur-sm border border-[#A67C37]/45 px-7 sm:px-14 py-12 sm:py-18 text-center space-y-6 sm:space-y-7 shadow-[0_14px_40px_-18px_rgba(13,31,22,0.16)] overflow-hidden"
        >
          <p className="font-ui text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#1D3B2B]">
            A Blessed Union
          </p>

          <p className="font-arabic text-3xl sm:text-5xl text-[#0D1F16] font-bold leading-relaxed">
            {weddingData.quranicBlessing.arabic}
          </p>

          <p className="font-script-botanical text-3xl sm:text-5xl text-[#8C6220] leading-tight">
            "{weddingData.quranicBlessing.shortTranslation}"
          </p>

          <p className="font-ui text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#1E3528]">
            {weddingData.quranicBlessing.shortSource}
          </p>

          <BotanicalDivider />

          <p className="font-editorial italic text-base sm:text-xl text-[#0D1F16] font-medium max-w-xl mx-auto leading-relaxed">
            "{weddingData.quranicBlessing.verse}"
          </p>
          <p className="font-ui text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#1E3528]">
            — {weddingData.quranicBlessing.source}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
