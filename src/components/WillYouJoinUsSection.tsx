import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { DiamondLineDivider, TopDiamondCluster } from './T10Ornaments';
import { CardButterflyBurst } from './RedButterflies';

export const WillYouJoinUsSection: React.FC = () => {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<'yes' | 'no' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !attendance) return;
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="py-14 sm:py-22 px-3 sm:px-6 relative z-20">
      <div className="relative max-w-5xl mx-auto space-y-7 sm:space-y-8">
        <CardButterflyBurst variant="right" />
        {/* Section Heading matching 00:34–00:39 in video */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-2.5"
        >
          <TopDiamondCluster />
          <h2 className="font-t10-heading text-4xl sm:text-5xl text-[#6E141A] font-semibold">
            Will You Join Us?
          </h2>
          <DiamondLineDivider />
          <p className="font-t10-body text-sm sm:text-base text-[#4A3838] max-w-sm mx-auto pt-1 leading-relaxed">
            We would be honoured by your presence. Kindly let us know if you can join us.
          </p>
        </motion.div>

        {/* Frosted Glass RSVP Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85 }}
          className="t10-frosted-card rounded-2xl p-6 sm:p-9"
        >
          {submitted ? (
            <div className="py-6 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#78171E] text-[#FAF3E3] flex items-center justify-center mx-auto shadow-md">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="font-t10-serif italic text-2xl text-[#6E141A]">
                Jazak Allahu Khairan, {name}!
              </h3>
              <p className="font-t10-body text-sm sm:text-base text-[#4A3838]">
                {attendance === 'yes'
                  ? 'We look forward to celebrating with you on Sunday, 13th December 2026.'
                  : 'Thank you for letting us know — please keep Nayaz & Raisha in your heartfelt duas.'}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Your Name */}
              <div className="space-y-1.5 text-left">
                <label
                  htmlFor="guest-name"
                  className="block font-t10-body text-xs sm:text-sm text-[#4A3838] font-medium"
                >
                  Your name
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg bg-white/88 border border-[#D8CBB8]/80 px-4 py-2.5 sm:py-3 font-t10-body text-sm sm:text-base text-[#2B181A] placeholder:text-[#9E8E8E] focus:outline-none focus:border-[#9C7C44] transition-colors"
                />
              </div>

              {/* Will You Attend? */}
              <div className="space-y-1.5 text-left">
                <span className="block font-t10-body text-xs sm:text-sm text-[#4A3838] font-medium">
                  Will you attend?
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttendance('yes')}
                    className={`rounded-lg py-2.5 sm:py-3 px-4 font-t10-body text-sm sm:text-base transition-all cursor-pointer border ${
                      attendance === 'yes'
                        ? 'bg-[#78171E] text-white border-[#78171E] shadow-sm'
                        : 'bg-white/88 hover:bg-white text-[#3B2628] border-[#D8CBB8]/80'
                    }`}
                  >
                    Yes, with pleasure
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttendance('no')}
                    className={`rounded-lg py-2.5 sm:py-3 px-4 font-t10-body text-sm sm:text-base transition-all cursor-pointer border ${
                      attendance === 'no'
                        ? 'bg-[#78171E] text-white border-[#78171E] shadow-sm'
                        : 'bg-white/88 hover:bg-white text-[#3B2628] border-[#D8CBB8]/80'
                    }`}
                  >
                    Unable to attend
                  </button>
                </div>
              </div>

              {/* Full-Width Dark Pill Submit Button */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-3 py-3 rounded-full bg-[#1C1210] hover:bg-[#2E1917] text-[#EAD7AE] border border-[#B59866]/55 shadow-[0_8px_20px_rgba(28,18,16,0.25)] cursor-pointer transition-colors"
                >
                  <span className="text-[#D4B46A] text-[9px]">✦</span>
                  <span className="font-t10-engraved text-[10px] sm:text-[11px] tracking-[0.22em] uppercase">
                    Send Response
                  </span>
                  <span className="text-[#D4B46A] text-[9px]">✦</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
