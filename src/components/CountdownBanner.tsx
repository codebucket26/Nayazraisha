import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CalendarPlus, Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export const CountdownBanner: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [status, setStatus] = useState<'upcoming' | 'live' | 'completed'>('upcoming');
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const forced = params?.get('status');

    const target = new Date(weddingData.date.targetIso).getTime();
    const end = new Date(weddingData.date.endIso).getTime();

    const update = () => {
      if (forced === 'live' || forced === 'completed' || forced === 'upcoming') {
        setStatus(forced);
        if (forced !== 'upcoming') return;
      }

      const now = Date.now();
      if (now >= end) {
        setStatus('completed');
      } else if (now >= target) {
        setStatus('live');
      } else {
        setStatus('upcoming');
        const diff = Math.max(0, target - now);
        setTimeLeft({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff % 86400000) / 3600000),
          minutes: Math.floor((diff % 3600000) / 60000),
          seconds: Math.floor((diff % 60000) / 1000),
        });
      }
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const handleAddToCalendar = () => {
    const nikah = weddingData.venues[0];
    const reception = weddingData.venues[1];
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      `${weddingData.couple.groom} & ${weddingData.couple.bride} - Wedding`
    )}&dates=${weddingData.date.calendarStartUtc}/${weddingData.date.calendarEndUtc}&details=${encodeURIComponent(
      `Nikah: ${nikah.time} at ${nikah.venueName}, ${nikah.addressLine}\nReception: ${reception.time} at ${reception.venueName}, ${reception.addressLine}`
    )}&location=${encodeURIComponent(`${nikah.venueName}, ${nikah.addressLine}`)}`;

    setIsAdding(true);
    window.open(url, '_blank');
    setTimeout(() => setIsAdding(false), 3000);
  };

  return (
    <section id="countdown" className="py-6 sm:py-12 px-4 relative z-20">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[380px] sm:min-h-[440px] flex flex-col justify-center rounded-3xl bg-gradient-to-br from-[#0E291C] via-[#153B29] to-[#0A1F15] text-[#FFFDF8] px-6 sm:px-12 py-12 sm:py-16 shadow-[0_24px_60px_-20px_rgba(10,31,21,0.5)] border border-[#C49A45]/55 overflow-hidden text-center"
        >
          {/* Soft botanical glow */}
          <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#2E7D54]/30 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-[#D4A244]/22 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-7 sm:space-y-8">
            <div className="space-y-1">
              <p className="font-ui text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#D7C39B]">
                Save the Date
              </p>
              <h3 className="font-editorial text-2xl sm:text-4xl font-semibold tracking-wide text-[#FCFBF7]">
                On {weddingData.date.formatted}
              </h3>
              <p className="font-ui text-xs sm:text-sm text-[#C7D6CB] tracking-wider">
                ({weddingData.date.hijri})
              </p>
            </div>

            {status === 'upcoming' && (
              <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto pt-1">
                {[
                  { label: 'Days', value: timeLeft.days },
                  { label: 'Hours', value: timeLeft.hours },
                  { label: 'Mins', value: timeLeft.minutes },
                  { label: 'Secs', value: timeLeft.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-2xl bg-[#385042]/80 border border-[#B8965A]/35 py-3 sm:py-4 px-1"
                  >
                    <span className="block font-editorial text-2xl sm:text-4xl font-semibold text-[#FCFBF7] leading-none">
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="block font-ui text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#D7C39B] mt-1.5">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {status === 'live' && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4D6B57]/60 border border-[#D7C39B]/50 text-xs sm:text-sm font-ui">
                <Sparkles className="w-4 h-4 text-[#D7C39B]" />
                <span>The Wedding Celebration is Underway Today!</span>
              </div>
            )}

            {status === 'completed' && (
              <p className="font-editorial italic text-base sm:text-lg text-[#E5ECE6]">
                Thank you for blessing Mohammed Nayaz &amp; Zainaba Raisha with your prayers.
              </p>
            )}

            <div className="pt-1">
              <button
                type="button"
                onClick={handleAddToCalendar}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFDF8] hover:bg-[#F5ECD9] text-[#0D1F16] font-ui text-xs font-bold uppercase tracking-[0.18em] shadow-md transition-all cursor-pointer"
              >
                <CalendarPlus className="w-4 h-4 text-[#8C6220]" />
                <span>{isAdding ? 'Opening Calendar...' : 'Add to Google Calendar'}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
