import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronUp, Share2 } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { BotanicalDivider } from './BotanicalArtwork';

export const FooterSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: `Wedding Invitation | ${weddingData.couple.groom} & ${weddingData.couple.bride}`,
      text: `You're invited to the wedding of ${weddingData.couple.groom} & ${weddingData.couple.bride} on ${weddingData.date.formatted}.`,
      url: window.location.href,
    };

    if (navigator.share && navigator.canShare?.(shareData)) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <footer className="pt-10 pb-16 px-4 text-center relative z-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.85 }}
        className="max-w-xl mx-auto space-y-5"
      >
        <BotanicalDivider />

        <h3 className="font-script-botanical text-5xl sm:text-6xl text-[#0D1F16] leading-tight">
          {weddingData.closing.greeting}
        </h3>

        <p className="font-editorial italic text-base sm:text-lg text-[#1E3528] font-medium max-w-md mx-auto">
          {weddingData.closing.note}
        </p>

        <p className="font-ui text-[11px] font-bold uppercase tracking-[0.24em] text-[#163826]">
          {weddingData.couple.groomShort} &amp; {weddingData.couple.brideShort} • 13.12.2026
        </p>

        <div className="flex items-center justify-center gap-3 pt-3">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#10291C] hover:bg-[#1B3F2C] text-[#FFFDF8] font-ui text-xs font-semibold uppercase tracking-[0.18em] shadow-sm transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#E5C88B]" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-[#E5C88B]" />
                <span>Share Invitation</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFFDF9] hover:bg-[#DFF0E5] text-[#0D1F16] border border-[#A67C37]/50 font-ui text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
          >
            <ChevronUp className="w-3.5 h-3.5 text-[#8C6220]" />
            <span>Top</span>
          </button>
        </div>
      </motion.div>
    </footer>
  );
};
