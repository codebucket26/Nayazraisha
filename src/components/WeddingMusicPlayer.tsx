import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';

export interface WeddingMusicPlayerHandle {
  startFromUserGesture: () => void;
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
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

const FEATURED_YT_ID = 'BEYlBLAa7qI';

export const WeddingMusicPlayer = forwardRef<
  WeddingMusicPlayerHandle,
  { showCoin?: boolean }
>(({ showCoin = false }, ref) => {
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const ytReadyRef = useRef(false);
  const hasUserOpenedRef = useRef(false);
  const isAudiblyPlayingRef = useRef(false);
  const [isMuted, setIsMuted] = useState(false);
  const isMutedRef = useRef(false);

  const playAudibly = useCallback((restart = false) => {
    const player = ytPlayerRef.current;
    if (!player || !ytReadyRef.current) return false;

    try {
      if (restart) {
        player.seekTo(0, true);
      }
      if (!isMutedRef.current) {
        player.unMute();
        player.setVolume(75);
      }
      player.playVideo();
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    let pollId: number | null = null;

    const initPlayer = () => {
      if (!mounted || !ytContainerRef.current || !window.YT?.Player || ytPlayerRef.current) {
        return;
      }

      ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
        height: '200',
        width: '200',
        videoId: FEATURED_YT_ID,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          disablekb: 1,
          enablejsapi: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          origin: window.location.origin,
          playlist: FEATURED_YT_ID,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (!mounted) return;
            ytReadyRef.current = true;
            if (hasUserOpenedRef.current) {
              event.target.seekTo(0, true);
              if (!isMutedRef.current) {
                event.target.unMute();
                event.target.setVolume(75);
              }
              event.target.playVideo();
            } else {
              event.target.mute();
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            if (!mounted) return;
            if (event.data === 0) {
              event.target.seekTo(0, true);
              event.target.playVideo();
            }
            if (event.data === 1 && hasUserOpenedRef.current && !isMutedRef.current) {
              event.target.unMute();
              event.target.setVolume(75);
              isAudiblyPlayingRef.current = true;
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
      pollId = window.setInterval(() => {
        if (window.YT?.Player) {
          initPlayer();
          if (pollId !== null) {
            window.clearInterval(pollId);
            pollId = null;
          }
        }
      }, 100);
    }

    const onNextInteraction = () => {
      if (
        hasUserOpenedRef.current &&
        !isAudiblyPlayingRef.current &&
        !isMutedRef.current &&
        ytReadyRef.current
      ) {
        playAudibly(false);
      }
    };
    window.addEventListener('touchstart', onNextInteraction, { passive: true });
    window.addEventListener('click', onNextInteraction, { passive: true });

    return () => {
      mounted = false;
      if (pollId !== null) window.clearInterval(pollId);
      window.removeEventListener('touchstart', onNextInteraction);
      window.removeEventListener('click', onNextInteraction);
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore cleanup errors
        }
        ytPlayerRef.current = null;
        ytReadyRef.current = false;
      }
    };
  }, [playAudibly]);

  useImperativeHandle(
    ref,
    () => ({
      startFromUserGesture: () => {
        hasUserOpenedRef.current = true;
        playAudibly(true);
      },
    }),
    [playAudibly]
  );

  const toggleMute = () => {
    const next = !isMutedRef.current;
    isMutedRef.current = next;
    setIsMuted(next);

    const player = ytPlayerRef.current;
    if (player && ytReadyRef.current) {
      try {
        if (next) {
          player.mute();
        } else {
          player.unMute();
          player.setVolume(75);
          player.playVideo();
        }
      } catch {
        // Ignore YT API errors
      }
    }
  };

  return (
    <>
      {/* In-viewport near-zero opacity player so browsers never throttle audio */}
      <div
        aria-hidden="true"
        className="fixed bottom-0 right-0 w-[200px] h-[200px] overflow-hidden pointer-events-none opacity-[0.001] -z-10"
      >
        <div ref={ytContainerRef} />
      </div>

      {/* Top-Right Brushed Gold Musical Note Coin Button (matching Screenshots 2–10) */}
      {showCoin && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute wedding music' : 'Mute wedding music'}
          title={isMuted ? 'Unmute music' : 'Mute music'}
          className="fixed top-4 right-4 sm:top-5 sm:right-5 z-[60] w-9 h-9 sm:w-10 sm:h-10 rounded-full t10-gold-coin flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
        >
          <span className="relative flex items-center justify-center text-[#1F1209] text-base sm:text-lg font-bold leading-none select-none">
            &#9834;
            {isMuted && (
              <span className="absolute w-5 h-[1.8px] bg-[#78171E] rotate-[-38deg] rounded-full" />
            )}
          </span>
        </button>
      )}
    </>
  );
});

WeddingMusicPlayer.displayName = 'WeddingMusicPlayer';
