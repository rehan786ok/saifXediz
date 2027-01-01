import { motion } from 'framer-motion';
import { ExternalLink, Play, Youtube } from 'lucide-react';
import type { YouTubeVideoItem } from '../data/portfolioData';
import YouTubeThumbnail from './YouTubeThumbnail';

interface VideoGallerySectionProps {
  videos: YouTubeVideoItem[];
  resolvedTitles: Record<string, string>;
  onSelectVideo: (video: YouTubeVideoItem) => void;
}

export default function VideoGallerySection({
  videos,
  resolvedTitles,
  onSelectVideo,
}: VideoGallerySectionProps) {
  return (
    <section
      id="more-work"
      aria-label="More Of My Work"
      className="w-full bg-[#0A0A23] px-4 pb-20 pt-4 md:px-[30px] md:pb-24"
    >
      {/* Section Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.215, 0.61, 0.355, 1] }}
        className="text-gradient-brand mb-12 text-center text-[clamp(28px,3.6vw,32px)] font-bold leading-[1.25] tracking-tight"
      >
        More Of My Work
      </motion.h2>

      {/* Desktop: 3 top row + 2 centered bottom row; Tablet: 2 cols; Mobile: 1 col */}
      <div className="mx-auto flex w-full max-w-[1380px] flex-wrap justify-center gap-[22px]">
        {videos.map((video, idx) => {
          const displayTitle = resolvedTitles[video.youtubeId] || video.title || video.fallbackLabel;

          return (
            <motion.article
              key={video.youtubeId}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.12,
                ease: [0.215, 0.61, 0.355, 1],
              }}
              className="group flex w-full flex-col md:w-[calc((100%-22px)/2)] lg:w-[calc((100%-44px)/3)]"
            >
              {/* Gradient border wrapper lights up smoothly on hover */}
              <div className="rounded-[18px] bg-white/10 p-[1.5px] transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#FF00C8] group-hover:via-[#A400FF] group-hover:to-[#FF0099] group-hover:shadow-[0_18px_40px_-14px_rgba(164,0,255,0.55),0_6px_22px_-10px_rgba(255,0,200,0.4)]">
                <button
                  type="button"
                  onClick={() => onSelectVideo(video)}
                  aria-label={`Play ${displayTitle}`}
                  className="relative block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-[16px] bg-[#121233] text-left"
                >
                  <YouTubeThumbnail
                    videoId={video.youtubeId}
                    alt={displayTitle}
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />

                  {/* Subtle dark overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A23]/75 via-[#0A0A23]/15 to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-85"
                  />

                  {/* Top Pick badge on Video 02 (8vNJsdycohs) */}
                  {video.badge && (
                    <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-gradient-to-r from-[#A400FF] to-[#FF0099] px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-[0_6px_18px_rgba(164,0,255,0.5)]">
                      {video.badge}
                    </span>
                  )}

                  {/* Centered Play Button */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    <span className="flex h-13 w-13 items-center justify-center rounded-full bg-[#0A0A23]/70 text-white ring-1 ring-white/25 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-r group-hover:from-[#A400FF] group-hover:to-[#FF0099] group-hover:ring-transparent sm:h-14 sm:w-14">
                      <Play className="ml-0.5 h-5 w-5 fill-white sm:h-6 sm:w-6" />
                    </span>
                  </span>
                </button>
              </div>

              {/* Original YouTube Title & Clickable Link Below Thumbnail */}
              <div className="mt-3.5 px-0.5">
                <h3
                  title={displayTitle}
                  onClick={() => onSelectVideo(video)}
                  className="line-clamp-2 cursor-pointer text-[17px] font-semibold leading-[1.4] text-white transition-colors duration-200 group-hover:text-[#FF9EE8]"
                >
                  {displayTitle}
                </h3>

                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex flex-wrap items-center gap-1.5 text-[13px] font-normal text-[#C49BFF] transition-colors duration-200 hover:text-[#FF00C8]"
                >
                  <Youtube size={14} className="shrink-0 text-[#FF0099]" />
                  <span className="break-all">{video.url}</span>
                  <span className="text-white/35">·</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#D8B4FE]">
                    Watch on YouTube
                    <ExternalLink size={11} />
                  </span>
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
