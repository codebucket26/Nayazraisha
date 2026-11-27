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
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getPlayerState?: () => number;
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

export const WeddingMusicPlayer = forwardRef<WeddingMusicPlayerHandle>((_, ref) => {
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const ytReadyRef = useRef(false);
  const hasUserOpenedRef = useRef(false);
  const isAudiblyPlayingRef = useRef(false);

  const playAudibly = useCallback((restart = false) => {
    const player = ytPlayerRef.current;
    if (!player || !ytReadyRef.current) return false;

    try {
      if (restart) {
        player.seekTo(0, true);
      }
      player.unMute();
      player.setVolume(75);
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
          // Pre-buffer silently while the "Tap to Open" gate is shown so audio starts instantly on tap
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
              // User already tapped "Tap to Open" before player finished booting
              event.target.seekTo(0, true);
              event.target.unMute();
              event.target.setVolume(75);
              event.target.playVideo();
            } else {
              // Keep pre-buffering silently until user taps "Tap to Open"
              event.target.mute();
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            if (!mounted) return;
            // 0 = ENDED -> seamlessly loop
            if (event.data === 0) {
              event.target.seekTo(0, true);
              event.target.playVideo();
            }
            // 1 = PLAYING
            if (event.data === 1 && hasUserOpenedRef.current) {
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
      // Poll briefly in case the preloaded script in index.html finished before React mounted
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

    // Safety net for strict mobile browsers: if the first tap happened before YT ready,
    // ensure the very next touch/click unmutes & starts playback immediately
    const onNextInteraction = () => {
      if (hasUserOpenedRef.current && !isAudiblyPlayingRef.current && ytReadyRef.current) {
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

  return (
    // Keep inside viewport at 200x200 with near-zero opacity so mobile/desktop browsers never throttle it
    <div
      aria-hidden="true"
      className="fixed bottom-0 right-0 w-[200px] h-[200px] overflow-hidden pointer-events-none opacity-[0.001] -z-10"
    >
      <div ref={ytContainerRef} />
    </div>
  );
});

WeddingMusicPlayer.displayName = 'WeddingMusicPlayer';
