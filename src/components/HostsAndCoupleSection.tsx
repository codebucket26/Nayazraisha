import React from 'react';
import { motion } from 'motion/react';
import { weddingData } from '../data/weddingData';
import { BotanicalDivider } from './BotanicalArtwork';

export const HostsAndCoupleSection: React.FC = () => {
  return (
    <section id="hosts-couple" className="py-12 sm:py-20 px-4 relative z-20">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[72svh] flex flex-col justify-center bg-[#FFFDF9]/92 backdrop-blur-sm border border-[#A67C37]/40 rounded-3xl sm:rounded-[2.25rem] px-6 sm:px-14 py-12 sm:py-20 shadow-[0_18px_50px_-20px_rgba(13,31,22,0.18)] text-center overflow-hidden"
        >
          {/* Subtle corner accents */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#A67C37]/65 rounded-tl-xl pointer-events-none" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-[#A67C37]/65 rounded-tr-xl pointer-events-none" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-[#A67C37]/65 rounded-bl-xl pointer-events-none" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[#A67C37]/65 rounded-br-xl pointer-events-none" />

          <div className="relative z-10 space-y-8 sm:space-y-10">
            {/* Hosts */}
            <div className="space-y-1.5">
              <p className="font-ui text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#224230]">
                With Joyful Hearts
              </p>
              <h3 className="font-editorial text-2xl sm:text-4xl font-bold text-[#0D1F16] tracking-wide">
                {weddingData.hosts.names}
              </h3>
              <p className="font-ui text-xs sm:text-sm text-[#1E3528] font-medium tracking-wide">
                {weddingData.hosts.address}
              </p>
            </div>

            {/* Formal Invitation Line */}
            <p className="font-editorial italic text-base sm:text-xl text-[#172D21] font-medium max-w-xl mx-auto leading-relaxed">
              {weddingData.hosts.invitationLine}
            </p>

            <BotanicalDivider />

            {/* Groom */}
            <div className="space-y-1.5">
              <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0D1F16] tracking-wide">
                {weddingData.couple.groom}
              </h2>
              <p className="font-ui text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-[#1E3528] uppercase">
                ({weddingData.couple.groomLineage})
              </p>
            </div>

            {/* With */}
            <div className="flex items-center justify-center gap-3">
              <span className="h-[1px] w-10 bg-[#8C6220]/55" />
              <span className="font-script-botanical text-3xl sm:text-4xl text-[#8C6220] leading-none">
                with
              </span>
              <span className="h-[1px] w-10 bg-[#8C6220]/55" />
            </div>

            {/* Bride */}
            <div className="space-y-1.5">
              <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0D1F16] tracking-wide">
                {weddingData.couple.bride}
              </h2>
              <p className="font-ui text-[11px] sm:text-xs font-semibold tracking-[0.1em] text-[#1E3528] uppercase max-w-md mx-auto leading-relaxed">
                ({weddingData.couple.brideLineage})
              </p>
            </div>

            {/* Celebration Lead */}
            <div className="pt-2">
              <p className="font-script-botanical text-2xl sm:text-4xl text-[#163826]">
                {weddingData.couple.celebrationLead}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
