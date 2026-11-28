import React, { useEffect, useRef, useState } from 'react';
import { BurgundyFloralBackdrop } from './components/BurgundyFloralBackdrop';
import { EnvelopeIntroGate } from './components/EnvelopeIntroGate';
import { RedButterflies } from './components/RedButterflies';
import { HeroArchSection } from './components/HeroArchSection';
import { LoveStoryScratchSection } from './components/LoveStoryScratchSection';
import { HostsAndCoupleSection } from './components/HostsAndCoupleSection';
import { EventsTimelineSection } from './components/EventsTimelineSection';
import { WillYouJoinUsSection } from './components/WillYouJoinUsSection';
import { CountdownBanner } from './components/CountdownBanner';
import { FooterSection } from './components/FooterSection';
import { WeddingMusicPlayer, WeddingMusicPlayerHandle } from './components/WeddingMusicPlayer';

export default function App() {
  const [hasBegun, setHasBegun] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [showScrollCue, setShowScrollCue] = useState(true);
  const musicPlayerRef = useRef<WeddingMusicPlayerHandle | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollCue(window.scrollY < 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen relative overflow-x-clip text-[#3B1014]">
      {/* Fixed Photorealistic Moody Burgundy & Pearl Floral Frame + Gold Border */}
      <BurgundyFloralBackdrop />

      {/* Opening Embossed Cream Rose Envelope -> Live Rose-Heart Video Gate */}
      <EnvelopeIntroGate
        onBegin={() => {
          setHasBegun(true);
          musicPlayerRef.current?.startFromUserGesture();
        }}
        onComplete={() => {
          setIsOpened(true);
        }}
      />

      {/* Animated Fluttering Crimson Monarch Butterflies */}
      <RedButterflies active={isOpened} />

      {/* Background Wedding Song + Top-Right Brushed Gold Music Coin (fades in with Hero) */}
      <WeddingMusicPlayer ref={musicPlayerRef} showCoin={isOpened} />

      {/* Main Wedding Invitation Flow (matching wedding-t10 video 1:1) */}
      <main className="relative z-20">
        <HeroArchSection isOpened={isOpened} showScrollCue={showScrollCue} />
        <LoveStoryScratchSection />
        <HostsAndCoupleSection />
        <EventsTimelineSection />
        <WillYouJoinUsSection />
        <CountdownBanner />
        <FooterSection />
      </main>
    </div>
  );
}
