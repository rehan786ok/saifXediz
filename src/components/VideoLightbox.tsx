import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
  Youtube,
} from 'lucide-react';
import type { YouTubeVideoItem } from '../data/portfolioData';
import { loadYouTubeIframeAPI, type YTPlayerInstance } from '../utils/youtubeApi';

interface VideoLightboxProps {
  video: YouTubeVideoItem | null;
  playlist: YouTubeVideoItem[];
  resolvedTitles: Record<string, string>;
  onClose: () => void;
  onSelectVideo: (video: YouTubeVideoItem) => void;
}

export default function VideoLightbox({
  video,
  playlist,
  resolvedTitles,
  onClose,
  onSelectVideo,
}: VideoLightboxProps) {
  const mountNodeRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const [embedError, setEmbedError] = useState(false);

  const currentIndex = video
    ? playlist.findIndex((item) => item.youtubeId === video.youtubeId)
    : -1;

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < playlist.length - 1;

  const goPrev = () => {
    if (hasPrev) onSelectVideo(playlist[currentIndex - 1]);
  };

  const goNext = () => {
    if (hasNext) onSelectVideo(playlist[currentIndex + 1]);
  };

  // Instantiate YouTube embed inside modal ONLY when opened; destroy completely on close
  useEffect(() => {
    if (!video || !mountNodeRef.current) return;

    let cancelled = false;
    setEmbedError(false);

    const mount = mountNodeRef.current;
    mount.innerHTML = '';

    // Attempt IFrame API for clean error detection (falls back to direct iframe if API blocked)
    loadYouTubeIframeAPI()
      .then((YT) => {
        if (cancelled || !mountNodeRef.current) return;
        const host = document.createElement('div');
        host.className = 'h-full w-full';
        mountNodeRef.current.innerHTML = '';
        mountNodeRef.current.appendChild(host);

        playerRef.current = new YT.Player(host, {
          videoId: video.youtubeId,
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: 1,
            playsinline: 1,
            controls: 1,
            rel: 0,
            fs: 1,
            modestbranding: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onError: () => {
              if (!cancelled) setEmbedError(true);
            },
          },
        });
      })
      .catch(() => {
        if (cancelled || !mountNodeRef.current) return;
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
        iframe.title = resolvedTitles[video.youtubeId] || video.title || video.fallbackLabel;
        iframe.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
        iframe.allowFullscreen = true;
        iframe.className = 'h-full w-full border-0';
        mountNodeRef.current.innerHTML = '';
        mountNodeRef.current.appendChild(iframe);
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
      if (mount) {
        mount.innerHTML = '';
      }
    };
  }, [video, resolvedTitles]);

  // Lock body scroll, restore exact position on close, keyboard support
  useEffect(() => {
    if (!video) return;
    const savedScrollY = window.scrollY;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        onSelectVideo(playlist[currentIndex - 1]);
      } else if (e.key === 'ArrowRight' && hasNext) {
        onSelectVideo(playlist[currentIndex + 1]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      window.scrollTo({ top: savedScrollY, behavior: 'instant' as ScrollBehavior });
    };
  }, [video, currentIndex, hasPrev, hasNext, onClose, onSelectVideo, playlist]);

  const activeTitle = video
    ? resolvedTitles[video.youtubeId] || video.title || video.fallbackLabel
    : '';

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Video Player: ${activeTitle}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040412]/90 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[1060px] flex-col overflow-hidden rounded-[20px] bg-[#0A0A23] ring-1 ring-[#A400FF]/40 shadow-[0_28px_90px_rgba(0,0,0,0.75)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
              <div className="min-w-0">
                {video.badge && (
                  <p className="mb-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#FF00C8]">
                    {video.badge}
                  </p>
                )}
                <h3 className="truncate text-[15px] font-semibold text-white sm:text-[17px]">
                  {activeTitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#FF00C8]/25 hover:text-[#FF00C8]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Responsive 16:9 YouTube Player Viewport */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              <div ref={mountNodeRef} className="absolute inset-0 h-full w-full" />

              {embedError && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-[#0A0A23]/95 px-6 text-center">
                  <AlertCircle size={38} className="text-[#FF00C8]" />
                  <p className="max-w-md text-[15px] text-[#D1D1DC]">
                    This video can&apos;t be embedded right now (embedding may be
                    disabled on YouTube). Watch it directly on YouTube below.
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

              {/* Previous / Next Navigation Arrows */}
              {hasPrev && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous video"
                  className="absolute left-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#0A0A23]/80 text-white ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-[#A400FF]"
                >
                  <ChevronLeft size={20} />
                </button>
              )}
              {hasNext && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next video"
                  className="absolute right-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#0A0A23]/80 text-white ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-[#A400FF]"
                >
                  <ChevronRight size={20} />
                </button>
              )}
            </div>

            {/* Footer bar with direct YouTube link & playlist counter */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0D0D2B] px-4 py-3 text-[13px] sm:px-5">
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#C49BFF] transition-colors hover:text-[#FF00C8]"
              >
                <Youtube size={16} className="text-[#FF0099]" />
                <span>Watch on YouTube</span>
                <ExternalLink size={12} />
              </a>

              <span className="tabular-nums text-[#D1D1DC]/75">
                {currentIndex + 1} / {playlist.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
