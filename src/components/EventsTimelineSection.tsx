import React from 'react';
import { motion } from 'motion/react';
import { weddingData } from '../data/weddingData';
import { DiamondLineDivider, TopDiamondCluster } from './T10Ornaments';
import { CardButterflyBurst } from './RedButterflies';

export const EventsTimelineSection: React.FC = () => {
  const timelineItems = [
    {
      id: 'nikah-bar',
      title: 'Nikah Ceremony',
      meta: '13 DEC 2026 • 11:00 AM',
    },
    {
      id: 'reception-bar',
      title: 'Reception',
      meta: '13 DEC 2026 • AFTER NIKAH',
    },
  ];

  return (
    <section id="events-venues" className="py-14 sm:py-22 px-3 sm:px-6 relative z-20 space-y-20 sm:space-y-24">
      {/* PART 1: Unstacking Dark Espresso-Burgundy Events Timeline Bars (00:29–00:31 in video) */}
      <div className="max-w-5xl mx-auto space-y-7 sm:space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-2"
        >
          <h2 className="font-t10-heading text-4xl sm:text-5xl text-[#6E141A] font-semibold">
            Events Timeline
          </h2>
          <DiamondLineDivider />
        </motion.div>

        <div className="relative flex flex-col">
          <CardButterflyBurst variant="left" />
          {timelineItems.map((item, idx) => (
            <React.Fragment key={item.id}>
              <motion.div
                initial={{ opacity: 0, y: idx === 0 ? 18 : -48, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ zIndex: timelineItems.length - idx }}
                className="t10-dark-bar relative rounded-xl py-4 sm:py-5 px-6 text-center"
              >
                <h3 className="font-t10-serif italic text-lg sm:text-xl text-[#EAD7AE] tracking-wide">
                  {item.title}
                </h3>
                <p className="font-t10-engraved text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#C9B7A2] mt-1">
                  {item.meta}
                </p>
              </motion.div>

              {/* Double Vertical Gold Connector Rods on Far Left & Far Right */}
              {idx < timelineItems.length - 1 && (
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scaleY: 0 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex items-center justify-between px-5 sm:px-7 h-4 sm:h-5 origin-top"
                >
                  <span className="w-1.5 h-full border-x border-[#C59F59]/85" />
                  <span className="w-1.5 h-full border-x border-[#C59F59]/85" />
                </motion.div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* PART 2: Frosted Glass "Venues" Card with Floral Arch Sticker (00:32–00:35 in video) */}
      <div className="relative max-w-5xl mx-auto space-y-7 sm:space-y-8">
        <CardButterflyBurst variant="center" />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-2"
        >
          <TopDiamondCluster withLines />
          <h2 className="font-t10-heading text-4xl sm:text-5xl text-[#6E141A] font-semibold">
            Venues
          </h2>
          <TopDiamondCluster withLines />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85 }}
          className="t10-frosted-card rounded-2xl py-10 sm:py-14 px-6 sm:px-12 text-center"
        >
          {/* Centered 3D Floral Curtain Arch Sticker */}
          <motion.img
            src="/t10/floral-arch.png"
            alt="Floral wedding arch"
            initial={{ opacity: 0, y: -16, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="w-36 sm:w-44 h-auto mx-auto mb-6 drop-shadow-[0_10px_18px_rgba(36,8,11,0.14)] select-none pointer-events-none"
          />

          <div className="max-w-lg mx-auto space-y-7">
            {weddingData.venues.map((venue, idx) => (
              <React.Fragment key={venue.id}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: 0.15 + idx * 0.16 }}
                  className="space-y-2.5"
                >
                  <h3 className="font-t10-serif italic text-xl sm:text-2xl text-[#6E141A] font-medium">
                    {venue.id === 'nikah' ? 'Nikah Ceremony' : 'Reception'}
                  </h3>
                  <p className="font-t10-body text-sm sm:text-base text-[#4A3838]">
                    {venue.venueName}, {venue.addressLine}
                  </p>
                  <div className="pt-1.5">
                    <a
                      href={venue.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-2 rounded-full bg-[#1C1210] hover:bg-[#2E1917] text-[#EAD7AE] border border-[#B59866]/65 shadow-[0_6px_16px_rgba(28,18,16,0.28)] transition-transform hover:scale-[1.03]"
                    >
                      <span className="text-[#D4B46A] text-[9px]">✦</span>
                      <span className="font-t10-engraved text-[9.5px] sm:text-[10px] tracking-[0.2em] uppercase">
                        View on Map
                      </span>
                      <span className="text-[#D4B46A] text-[9px]">✦</span>
                    </a>
                  </div>
                </motion.div>

                {idx < weddingData.venues.length - 1 && (
                  <TopDiamondCluster withLines className="py-1" />
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
