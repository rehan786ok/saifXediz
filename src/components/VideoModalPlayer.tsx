import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { PortfolioProject, SiteConfig } from '../config/portfolioConfig';
import {
  buildWhatsAppUrl,
  formatShortDuration,
  parseVideoUrl,
} from '../utils/media';
import { CanvasMotionPreview } from './CanvasMotionPreview';

interface VideoModalPlayerProps {
  project: PortfolioProject | null;
  config: SiteConfig;
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
}

const SPEEDS = [0.5, 1, 1.25, 1.5, 2];

function parseDurationToSeconds(dur: string): number {
  const parts = dur.split(':').map((n) => parseInt(n, 10));
  if (parts.length === 2 && parts.every((n) => !Number.isNaN(n))) {
    return Math.max(12, parts[0] * 60 + parts[1]);
  }
  return 48;
}

export function VideoModalPlayer({
  project,
  config,
  onClose,
  onSelectProject,
}: VideoModalPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(48);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const source = useMemo(
    () => parseVideoUrl(project?.videoUrl || ''),
    [project?.videoUrl]
  );

  useEffect(() => {
    if (!project) return;
    setCurrentTime(0);
    setPlaying(true);
    setSpeed(1);
    setDuration(parseDurationToSeconds(project.duration));
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [project]);

  useEffect(() => {
    if (!project || source.type !== 'demo' || !playing) return;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.08 * speed;
        return next >= duration ? 0 : next;
      });
    }, 80);
    return () => window.clearInterval(interval);
  }, [project, source.type, playing, speed, duration]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || source.type !== 'mp4') return;
    v.muted = muted;
    v.playbackRate = speed;
    if (playing) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [playing, muted, speed, source.type]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      containerRef.current.requestFullscreen?.().catch(() => {});
    }
  }, []);

  const currentIdx = project
    ? config.projects.findIndex((p) => p.id === project.id)
    : -1;

  const navigateProject = useCallback(
    (delta: number) => {
      if (currentIdx < 0 || config.projects.length < 2) return;
      const nextIdx = (currentIdx + delta + config.projects.length) % config.projects.length;
      onSelectProject(config.projects[nextIdx]);
    },
    [currentIdx, config.projects, onSelectProject]
  );

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === ' ' && source.type !== 'youtube' && source.type !== 'vimeo') {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key.toLowerCase() === 'm') {
        setMuted((m) => !m);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key === 'ArrowRight') {
        if (source.type === 'mp4' && videoRef.current) {
          videoRef.current.currentTime = Math.min(duration, videoRef.current.currentTime + 5);
        } else if (source.type === 'demo') {
          setCurrentTime((t) => Math.min(duration, t + 5));
        }
      } else if (e.key === 'ArrowLeft') {
        if (source.type === 'mp4' && videoRef.current) {
          videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 5);
        } else if (source.type === 'demo') {
          setCurrentTime((t) => Math.max(0, t - 5));
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, source.type, toggleFullscreen, duration]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrentTime(val);
    if (source.type === 'mp4' && videoRef.current) {
      videoRef.current.currentTime = val;
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-[#140B29]/80 p-3 sm:p-6 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#E6E0F5] bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E6E0F5] px-4 py-3.5 sm:px-6">
              <div className="min-w-0 pr-4">
                <div className="flex items-center gap-2 text-[11px] font-mono-tech text-[#524B68]">
                  <span className="font-semibold text-[#7C3AED]">
                    {project.isSample ? 'Sample Demo' : 'Client Project'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>
                <h2 className="truncate font-display text-lg sm:text-xl font-bold text-[#110E1B]">
                  {project.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {currentIdx >= 0 && config.projects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => navigateProject(-1)}
                      aria-label="Previous project"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6E0F5] text-[#524B68] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateProject(1)}
                      aria-label="Next project"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6E0F5] text-[#524B68] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close video player"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6E0F5] bg-[#FAF8FF] text-[#110E1B] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Viewport */}
            <div className="relative aspect-video w-full bg-[#110B22] overflow-hidden">
              {source.type === 'youtube' || source.type === 'vimeo' ? (
                <iframe
                  src={source.embedUrl}
                  title={project.title}
                  className="h-full w-full border-0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              ) : source.type === 'mp4' ? (
                <video
                  ref={videoRef}
                  src={source.src}
                  poster={project.thumbnail}
                  playsInline
                  loop
                  muted={muted}
                  onLoadedMetadata={(e) => {
                    if (Number.isFinite(e.currentTarget.duration)) {
                      setDuration(e.currentTarget.duration);
                    }
                  }}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onClick={() => setPlaying((p) => !p)}
                  className="h-full w-full object-contain cursor-pointer"
                />
              ) : (
                <div
                  className="relative h-full w-full cursor-pointer"
                  onClick={() => setPlaying((p) => !p)}
                >
                  {project.thumbnail && (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover opacity-55 transition-transform duration-700 ${
                        playing ? 'scale-[1.04]' : 'scale-100'
                      }`}
                    />
                  )}
                  <div className="absolute inset-0 mix-blend-screen opacity-85">
                    <CanvasMotionPreview
                      theme={project.canvasTheme}
                      active={playing}
                      timeSeconds={currentTime}
                      speed={speed}
                      label={project.title}
                      showreelMode={project.id === 'saif-showreel'}
                      variant="dark"
                    />
                  </div>
                  {!playing && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#110B22]/40">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#7C3AED] text-white shadow-xl">
                        <Play className="h-7 w-7 fill-current translate-x-0.5" />
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Playback Controls */}
            {(source.type === 'mp4' || source.type === 'demo') && (
              <div className="border-t border-[#E6E0F5] bg-[#FAF8FF] px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? 'Pause' : 'Play'}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#7C3AED] text-white hover:bg-[#6D28D9]"
                  >
                    {playing ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="h-4 w-4 fill-current translate-x-0.5" />
                    )}
                  </button>

                  <span className="font-mono-tech text-[11px] text-[#524B68] w-11 shrink-0">
                    {formatShortDuration(currentTime)}
                  </span>

                  <div className="relative flex-1 flex items-center">
                    <input
                      type="range"
                      min={0}
                      max={duration}
                      step={0.1}
                      value={currentTime}
                      onChange={handleSeek}
                      aria-label="Seek video timeline"
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#7C3AED]"
                      style={{
                        background: `linear-gradient(to right, #7C3AED ${progressPct}%, #E6E0F5 ${progressPct}%)`,
                      }}
                    />
                  </div>

                  <span className="font-mono-tech text-[11px] text-[#524B68] w-11 shrink-0 text-right">
                    {formatShortDuration(duration)}
                  </span>

                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E6E0F5] bg-white text-[#110E1B] hover:border-[#7C3AED] hover:text-[#7C3AED]"
                  >
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = (SPEEDS.indexOf(speed) + 1) % SPEEDS.length;
                      setSpeed(SPEEDS[nextIdx]);
                    }}
                    aria-label="Change playback speed"
                    className="hidden sm:inline-flex h-9 items-center justify-center rounded-lg border border-[#E6E0F5] bg-white px-2.5 font-mono-tech text-[11px] text-[#110E1B] hover:border-[#7C3AED] hover:text-[#7C3AED]"
                  >
                    {speed}×
                  </button>

                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E6E0F5] bg-white text-[#110E1B] hover:border-[#7C3AED] hover:text-[#7C3AED]"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-4 w-4" />
                    ) : (
                      <Maximize2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="flex flex-col gap-4 border-t border-[#E6E0F5] bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 overflow-y-auto">
              <div className="max-w-2xl">
                <p className="text-sm text-[#524B68] leading-relaxed">{project.description}</p>
                <p className="mt-1.5 font-mono-tech text-[11px] text-[#524B68]/80">
                  Tools: {project.tools.join(' · ')}
                  {source.type === 'demo' && ' · Interactive Demo Sequence (Replace with YouTube/Vimeo/MP4 in Manage Portfolio)'}
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  config.whatsappDigits,
                  `Hello ${config.brandName}, I saw "${project.title}" (${project.category}) on your portfolio and would like to discuss a similar video edit.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#7C3AED] px-5 py-3 text-xs font-semibold tracking-wider text-white hover:bg-[#6D28D9] whitespace-nowrap shrink-0"
              >
                <span>REQUEST SIMILAR EDIT</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
