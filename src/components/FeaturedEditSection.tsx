import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play, Volume2, VolumeX, Youtube, AlertCircle } from 'lucide-react';
import type { YouTubeVideoItem } from '../data/portfolioData';
import YouTubeThumbnail from './YouTubeThumbnail';
import { loadYouTubeIframeAPI, type YTPlayerInstance } from '../utils/youtubeApi';

interface FeaturedEditSectionProps {
  video: YouTubeVideoItem;
  title: string;
  forcePause: boolean;
}

export default function FeaturedEditSection({
  video,
  title,
  forcePause,
}: FeaturedEditSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const mountNodeRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);

  const [apiBooted, setApiBooted] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasStartedOnce, setHasStartedOnce] = useState(false);
  const [embedError, setEmbedError] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  // Refs avoid stale closures inside IntersectionObserver & YT event callbacks
  const isInViewRef = useRef(false);
  const manualPauseRef = useRef(false);
  const programmaticActionRef = useRef<'play' | 'pause' | null>(null);
  const forcePauseRef = useRef(forcePause);
  const savedTimeRef = useRef(0);
  const hasStartedOnceRef = useRef(false);

  useEffect(() => {
    forcePauseRef.current = forcePause;
    const player = playerRef.current;
    if (!player) return;

    if (forcePause) {
      try {
        const state = player.getPlayerState();
        if (state === 1 || state === 3) {
          savedTimeRef.current = player.getCurrentTime() || savedTimeRef.current;
          programmaticActionRef.current = 'pause';
          player.pauseVideo();
        }
      } catch {
        // Ignore unready player calls
      }
    }
  }, [forcePause]);

  // Pre-initialize YouTube IFrame API shortly before the featured player enters view
  useEffect(() => {
    const el = playerContainerRef.current;
    if (!el || apiBooted) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setApiBooted(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '420px 0px' }
    );

    preloadObserver.observe(el);
    return () => preloadObserver.disconnect();
  }, [apiBooted]);

  // Instantiate YouTube player once API is booted
  useEffect(() => {
    if (!apiBooted || !mountNodeRef.current || playerRef.current) return;

    let cancelled = false;

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (cancelled || !mountNodeRef.current) return;

        // Create a dedicated inner element for YT.Player so React never conflicts with replaced iframe
        const iframeHost = document.createElement('div');
        iframeHost.className = 'h-full w-full';
        mountNodeRef.current.innerHTML = '';
        mountNodeRef.current.appendChild(iframeHost);

        playerRef.current = new YT.Player(iframeHost, {
          videoId: video.youtubeId,
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: 0,
            mute: 1,
            playsinline: 1,
            controls: 1,
            rel: 0,
            modestbranding: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              setPlayerReady(true);
              event.target.mute();
              setIsMuted(true);

              if (isInViewRef.current && !manualPauseRef.current && !forcePauseRef.current) {
                programmaticActionRef.current = 'play';
                event.target.playVideo();

                // Detect autoplay block if player doesn't transition to playing within 1.4s
                window.setTimeout(() => {
                  if (cancelled) return;
                  try {
                    const st = event.target.getPlayerState();
                    if (st !== YT.PlayerState.PLAYING && st !== YT.PlayerState.BUFFERING) {
                      setAutoplayBlocked(true);
                    }
                  } catch {
                    // noop
                  }
                }, 1400);
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const { PLAYING, PAUSED, ENDED, BUFFERING } = YT.PlayerState;

              if (event.data === PLAYING) {
                programmaticActionRef.current = null;
                manualPauseRef.current = false;
                hasStartedOnceRef.current = true;
                setHasStartedOnce(true);
                setIsPlaying(true);
                setAutoplayBlocked(false);
                try {
                  setIsMuted(event.target.isMuted());
                } catch {
                  // noop
                }
              } else if (event.data === PAUSED) {
                setIsPlaying(false);
                try {
                  savedTimeRef.current = event.target.getCurrentTime() || savedTimeRef.current;
                } catch {
                  // noop
                }
                if (programmaticActionRef.current === 'pause') {
                  programmaticActionRef.current = null;
                } else if (isInViewRef.current && !forcePauseRef.current) {
                  // User paused manually inside the viewport — never force-resume!
                  manualPauseRef.current = true;
                }
              } else if (event.data === ENDED) {
                setIsPlaying(false);
                savedTimeRef.current = 0;
              } else if (event.data === BUFFERING) {
                hasStartedOnceRef.current = true;
                setHasStartedOnce(true);
              }
            },
            onError: () => {
              if (cancelled) return;
              setEmbedError(true);
              setIsPlaying(false);
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          setAutoplayBlocked(true);
        }
      });

    return () => {
      cancelled = true;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // noop
        }
        playerRef.current = null;
      }
    };
  }, [apiBooted, video.youtubeId]);

  // Autoplay muted when >= 50% visible; pause when leaving viewport
  useEffect(() => {
    const el = playerContainerRef.current;
    if (!el) return;

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        const nowInView = entry.intersectionRatio >= 0.5;
        isInViewRef.current = nowInView;

        const player = playerRef.current;
        if (!player || !playerReady) return;

        if (nowInView) {
          if (!manualPauseRef.current && !forcePauseRef.current) {
            try {
              const state = player.getPlayerState();
              if (state !== 1 && state !== 3) {
                if (savedTimeRef.current > 0 && hasStartedOnceRef.current) {
                  player.seekTo(savedTimeRef.current, true);
                }
                programmaticActionRef.current = 'play';
                player.playVideo();
              }
            } catch {
              // noop
            }
          }
        } else if (entry.intersectionRatio < 0.35) {
          try {
            const state = player.getPlayerState();
            if (state === 1 || state === 3) {
              savedTimeRef.current = player.getCurrentTime() || savedTimeRef.current;
              programmaticActionRef.current = 'pause';
              player.pauseVideo();
            }
          } catch {
            // noop
          }
        }
      },
      { threshold: [0, 0.35, 0.5, 0.75] }
    );

    visibilityObserver.observe(el);
    return () => visibilityObserver.disconnect();
  }, [playerReady]);

  const handleManualPlay = () => {
    setApiBooted(true);
    manualPauseRef.current = false;
    setAutoplayBlocked(false);

    const player = playerRef.current;
    if (player && playerReady) {
      try {
        programmaticActionRef.current = 'play';
        player.playVideo();
      } catch {
        // noop
      }
    }
  };

  const handleToggleMute = () => {
    const player = playerRef.current;
    if (!player || !playerReady) return;

    try {
      if (isMuted) {
        player.unMute();
        player.setVolume(100);
        setIsMuted(false);
      } else {
        player.mute();
        setIsMuted(true);
      }
    } catch {
      // noop
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-label="Featured Edit"
      className="w-full scroll-mt-[70px] bg-[#0A0A23] px-4 pb-16 pt-4 md:px-[30px] md:pb-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.215, 0.61, 0.355, 1] }}
        className="mx-auto w-full max-w-[1200px] md:w-[90%]"
      >
        {/* Heading + Highlighted ★ BEST EDIT Badge */}
        <div className="mb-7 flex flex-col items-center justify-center gap-3 text-center">
          <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#FF00C8]/20 to-[#A400FF]/25 px-4 py-1 text-[12px] font-semibold tracking-[0.14em] text-[#FF9EE8] ring-1 ring-[#FF00C8]/45">
            {video.badge || '★ BEST EDIT'}
          </span>
          <h2 className="text-gradient-brand text-[clamp(28px,3.8vw,36px)] font-bold leading-[1.2] tracking-tight">
            Featured Edit
          </h2>
        </div>

        {/* Cinematic 16:9 Showcase with Animated Pink/Purple Gradient Border & Purple Glow */}
        <div
          ref={playerContainerRef}
          className="featured-gradient-border relative rounded-[22px] p-[2px] shadow-[0_24px_75px_-16px_rgba(164,0,255,0.55),0_10px_35px_-12px_rgba(255,0,200,0.4)]"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-[#06061A]">
            {/* YouTube IFrame Player API mount node */}
            <div ref={mountNodeRef} className="absolute inset-0 h-full w-full" />

            {/* Original high-resolution thumbnail shown prior to playback or when blocked */}
            {(!hasStartedOnce || autoplayBlocked) && !embedError && (
              <div
                className="group absolute inset-0 z-10 cursor-pointer"
                onClick={handleManualPlay}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleManualPlay();
                  }
                }}
                aria-label={`Play Featured Edit: ${title}`}
              >
                <YouTubeThumbnail
                  videoId={video.youtubeId}
                  alt={title}
                  eager={true}
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A23]/65 via-[#0A0A23]/20 to-transparent"
                />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#A400FF] to-[#FF0099] text-white shadow-[0_14px_40px_rgba(255,0,153,0.55)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                    <Play className="ml-1 h-7 w-7 fill-white sm:h-9 sm:w-9" />
                  </span>
                </span>
              </div>
            )}

            {/* Attractive Tap to Unmute button while muted autoplay runs */}
            {hasStartedOnce && !embedError && !autoplayBlocked && isPlaying && (
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Tap to unmute video' : 'Mute video'}
                className="absolute bottom-14 right-4 z-20 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0A0A23]/85 px-4 py-2 text-[13px] font-semibold text-white ring-1 ring-[#FF00C8]/55 backdrop-blur-md transition-all duration-200 hover:scale-[1.04] hover:bg-[#A400FF] sm:bottom-16 sm:right-5"
              >
                {isMuted ? (
                  <>
                    <VolumeX size={16} className="text-[#FF00C8]" />
                    <span>Tap to Unmute</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={16} className="text-[#FFFFFF]" />
                    <span>Mute</span>
                  </>
                )}
              </button>
            )}

            {/* Embed error / unavailable fallback */}
            {embedError && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-[#0A0A23]/95 px-6 text-center">
                <AlertCircle size={36} className="text-[#FF00C8]" />
                <p className="max-w-md text-[15px] text-[#D1D1DC]">
                  Embedded playback is unavailable for this video on YouTube. You
                  can watch it directly on YouTube below.
                </p>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-cta inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[15px] font-semibold text-white"
                >
                  <Youtube size={18} />
                  <span>Watch on YouTube</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Exact YouTube Title + Clickable Short Link Below Featured Video */}
        <div className="mt-5 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="text-[17px] font-semibold leading-[1.45] text-white sm:text-[18px]">
              {title}
            </h3>
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex flex-wrap items-center gap-1.5 text-[13px] font-normal text-[#C49BFF] transition-colors duration-200 hover:text-[#FF00C8]"
            >
              <Youtube size={15} className="shrink-0 text-[#FF0099]" />
              <span className="break-all">{video.url}</span>
              <span className="text-white/40">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-[#D8B4FE]">
                Watch on YouTube
                <ExternalLink size={12} />
              </span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
