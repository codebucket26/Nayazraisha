import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { BotanicalGateModal } from './components/BotanicalGateModal';
import { MandalaBackground } from './components/MandalaBackground';
import { FloatingLeaves } from './components/FloatingLeaves';
import { HeroArchSection } from './components/HeroArchSection';
import { CoupleScrollSection } from './components/CoupleScrollSection';
import { HostsAndCoupleSection } from './components/HostsAndCoupleSection';
import { CountdownBanner } from './components/CountdownBanner';
import { EventsTimelineSection } from './components/EventsTimelineSection';
import { BlessingSection } from './components/BlessingSection';
import { FooterSection } from './components/FooterSection';
import { WeddingMusicPlayer, WeddingMusicPlayerHandle } from './components/WeddingMusicPlayer';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [showScrollCue, setShowScrollCue] = useState(true);
  const musicPlayerRef = useRef<WeddingMusicPlayerHandle | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setShowScrollCue(window.scrollY < 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-botanical-linen text-[#0D1F16] relative overflow-x-clip">
      {/* Top Antique-Brass Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1A4D33] via-[#B8862D] to-[#0D1F16] origin-left z-40"
      />

      {/* Full-Page Ornate Golden Mandala Background */}
      <MandalaBackground />

      {/* Subtle Botanical Outer Frame */}
      <div className="fixed inset-2 sm:inset-3 border border-[#8C6220]/25 rounded-2xl pointer-events-none z-30" />

      {/* Opening Double-Door Botanical Gate */}
      <BotanicalGateModal
        onOpen={() => {
          setIsOpened(true);
          musicPlayerRef.current?.startFromUserGesture();
        }}
      />

      {/* Gentle Floating Eucalyptus Leaves */}
      <FloatingLeaves active={isOpened} />

      {/* Background Wedding Audio Player */}
      <WeddingMusicPlayer ref={musicPlayerRef} />

      {/* Main Content Flow */}
      <main className="relative z-20">
        <HeroArchSection isOpened={isOpened} showScrollCue={showScrollCue} />
        <CoupleScrollSection />
        <HostsAndCoupleSection />
        <CountdownBanner />
        <EventsTimelineSection />
        <BlessingSection />
        <FooterSection />
      </main>
    </div>
  );
}
