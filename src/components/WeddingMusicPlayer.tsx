import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';

export interface WeddingMusicPlayerHandle {
  startFromUserGesture: () => void;
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const FEATURED_YT_ID = 'i4FrcctrqxU';

const FALLBACK_MELODY = [
  293.66, 329.63, 349.23, 392.0, 440.0, 0, 392.0, 349.23,
  329.63, 349.23, 392.0, 349.23, 329.63, 293.66, 0, 293.66,
  440.0, 466.16, 523.25, 466.16, 440.0, 392.0, 349.23, 0,
  392.0, 349.23, 329.63, 293.66, 329.63, 293.66, 0, 0,
];

const FALLBACK_CHORDS = [
  [146.83, 220.0, 293.66],
  [174.61, 220.0, 261.63],
  [196.0, 233.08, 293.66],
  [146.83, 220.0, 293.66],
];

export const WeddingMusicPlayer = forwardRef<WeddingMusicPlayerHandle>((_, ref) => {
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const ytReadyRef = useRef(false);
  const ytFailedRef = useRef(false);
  const pendingYtPlayRef = useRef(false);
  const isPlayingRef = useRef(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  const stopSynth = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startFallbackMelody = useCallback(() => {
    stopSynth();
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.24;
      master.connect(ctx.destination);
      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }

    const playStep = (step: number) => {
      const ctx = audioCtxRef.current;
      const master = masterGainRef.current;
      if (!ctx || !master || ctx.state !== 'running') return;

      const now = ctx.currentTime;
      const beatSec = 60 / 84 / 2;

      if (step % 8 === 0) {
        const chord = FALLBACK_CHORDS[Math.floor((step % 32) / 8) % FALLBACK_CHORDS.length];
        chord.forEach((freq) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(650, now);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.08, now + 0.5);
          gain.gain.exponentialRampToValueAtTime(0.001, now + beatSec * 8.2);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(master);
          osc.start(now);
          osc.stop(now + beatSec * 8.5);
        });
      }

      const noteFreq = FALLBACK_MELODY[step % FALLBACK_MELODY.length];
      if (noteFreq > 0) {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(noteFreq, now);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2200, now);
        filter.frequency.exponentialRampToValueAtTime(520, now + beatSec * 2.2);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + beatSec * 2.6);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(master);
        osc.start(now);
        osc.stop(now + beatSec * 2.8);
      }
    };

    stepRef.current = 0;
    playStep(0);
    stepRef.current = 1;
    timerRef.current = window.setInterval(() => {
      if (!isPlayingRef.current) return;
      playStep(stepRef.current);
      stepRef.current += 1;
    }, Math.round((60 / 84 / 2) * 1000));
  }, [stopSynth]);

  useEffect(() => {
    let mounted = true;

    const initPlayer = () => {
      if (!mounted || !ytContainerRef.current || !window.YT?.Player || ytPlayerRef.current) {
        return;
      }
      ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
        height: '1',
        width: '1',
        videoId: FEATURED_YT_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          playlist: FEATURED_YT_ID,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (!mounted) return;
            ytReadyRef.current = true;
            event.target.setVolume(60);
            if (pendingYtPlayRef.current && isPlayingRef.current) {
              pendingYtPlayRef.current = false;
              event.target.unMute();
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            if (!mounted) return;
            if (event.data === 0) {
              event.target.playVideo();
            }
          },
          onError: () => {
            if (!mounted) return;
            ytFailedRef.current = true;
            if (isPlayingRef.current) {
              startFallbackMelody();
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      mounted = false;
      stopSynth();
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore cleanup errors
        }
        ytPlayerRef.current = null;
        ytReadyRef.current = false;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [startFallbackMelody, stopSynth]);

  useImperativeHandle(
    ref,
    () => ({
      startFromUserGesture: () => {
        isPlayingRef.current = true;
        if (!ytFailedRef.current) {
          if (ytPlayerRef.current && ytReadyRef.current) {
            try {
              ytPlayerRef.current.unMute();
              ytPlayerRef.current.setVolume(60);
              ytPlayerRef.current.playVideo();
              return;
            } catch {
              // Fall back to gentle melody
            }
          } else {
            pendingYtPlayRef.current = true;
            return;
          }
        }
        startFallbackMelody();
      },
    }),
    [startFallbackMelody]
  );

  return (
    <div
      aria-hidden="true"
      className="fixed -left-[9999px] -top-[9999px] w-px h-px overflow-hidden pointer-events-none opacity-0"
    >
      <div ref={ytContainerRef} />
    </div>
  );
});

WeddingMusicPlayer.displayName = 'WeddingMusicPlayer';
