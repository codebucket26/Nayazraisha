import React from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, Navigation, Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { BotanicalDivider } from './BotanicalArtwork';

export const EventsTimelineSection: React.FC = () => {
  return (
    <section id="events-venues" className="py-12 sm:py-20 px-4 relative z-20">
      <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">
        {/* Section Heading */}
        <div className="text-center space-y-2">
          <p className="font-ui text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-[#1D3B2B]">
            Wedding Itinerary
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0D1F16]">
            Ceremony &amp; Celebration
          </h2>
          <BotanicalDivider className="pt-1" />
        </div>

        {/* Two Side-by-Side Botanical Event Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {weddingData.venues.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.85, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[430px] sm:min-h-[470px] rounded-3xl bg-[#FFFDF9]/92 backdrop-blur-sm border border-[#A67C37]/40 px-7 sm:px-9 py-9 sm:py-11 shadow-[0_14px_40px_-18px_rgba(13,31,22,0.18)] flex flex-col justify-between gap-8"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DFF0E5] text-[#0D1F16] font-ui text-[10px] font-bold uppercase tracking-[0.2em]">
                    <Sparkles className="w-3 h-3 text-[#8C6220]" />
                    {event.badge}
                  </span>
                  <span className="font-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[#224230]">
                    {event.plusCode}
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0D1F16]">
                    {event.title}
                  </h3>
                  <p className="font-ui text-xs text-[#1E3528] font-medium mt-1">{event.subNote}</p>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#2E5E43]/20">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#DFF0E5] flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-4 h-4 text-[#0D1F16]" />
                    </div>
                    <div>
                      <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#224230] font-bold">
                        Time
                      </p>
                      <p className="font-editorial text-lg sm:text-xl font-bold text-[#0D1F16]">
                        {event.time}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#DFF0E5] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4 text-[#0D1F16]" />
                    </div>
                    <div>
                      <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#224230] font-bold">
                        Venue
                      </p>
                      <p className="font-editorial text-lg sm:text-xl font-bold text-[#0D1F16] leading-snug">
                        {event.venueName}
                      </p>
                      <p className="font-ui text-xs text-[#1E3528] font-medium leading-relaxed">
                        {event.addressLine}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Exact Google Maps Direction Button */}
              <div className="pt-1">
                <a
                  href={event.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#10291C] hover:bg-[#1B3F2C] text-[#FFFDF8] font-ui text-[11px] font-semibold uppercase tracking-[0.18em] shadow-sm transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#E5C88B]" />
                  <span>Get Directions</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
