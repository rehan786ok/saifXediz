import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import type { SiteConfig } from '../config/portfolioConfig';
import { buildWhatsAppUrl, formatTimecode } from '../utils/media';
import { CanvasMotionPreview } from './CanvasMotionPreview';

interface HeroSectionProps {
  config: SiteConfig;
  onExploreWork: () => void;
  onPlayShowreel: () => void;
}

export function HeroSection({
  config,
  onExploreWork,
  onPlayShowreel,
}: HeroSectionProps) {
  const [timeSeconds, setTimeSeconds] = useState(14.32);

  // Subtle mouse-responsive parallax for the showreel stage
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 24 });
  const sy = useSpring(my, { stiffness: 120, damping: 24 });
  const bgX = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const bgY = useTransform(sy, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setTimeSeconds((prev) => (prev >= 180 ? 0 : prev + 1 / 24));
    }, 1000 / 12);
    return () => window.clearInterval(id);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappDigits,
    `Hello ${config.brandName}, I am interested in your video editing services. I would like to discuss my project.`
  );

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-[#050505] pt-24 pb-8 md:pt-28 md:pb-10"
    >
      {/* Background Showreel Layer (Keyframe Image + Subtle Animated Canvas + Measured Contrast Scrim) */}
      <motion.div
        style={{ x: bgX, y: bgY, scale: 1.04 }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={config.heroImage}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-55 brightness-[0.82]"
        />
        <div className="absolute inset-0 opacity-35 mix-blend-screen">
          <CanvasMotionPreview theme="motion-prism" showreelMode />
        </div>
      </motion.div>

      {/* Atmospheric contrast scrim ensuring 4.5:1+ legibility everywhere */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]/65"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/55 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 studio-grid opacity-55"
        aria-hidden="true"
      />

      {/* Top Reel Frame Bar (Record indicator & timecode strictly inside the showreel viewport) */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[11px] font-mono-tech tracking-[0.14em] text-[#A1A1AA]">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 text-white/90">
              <span className="h-2 w-2 rounded-full bg-[#B6FF00] animate-pulse" aria-hidden="true" />
              REC · 24 FPS
            </span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="hidden sm:inline">4K MASTER REEL</span>
          </div>
          <span className="tabular-nums text-white/90">{formatTimecode(timeSeconds)}</span>
        </div>
      </div>

      {/* Main Hero Copy & Play Showreel Anchor */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 font-mono-tech text-xs tracking-[0.18em] text-[#A1A1AA]"
            >
              {config.heroLabel}
            </motion.p>

            <h1 className="font-display text-[clamp(2.6rem,6.4vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-white [text-wrap:balance]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  I TURN RAW
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  FOOTAGE INTO
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-[#B6FF00]"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  POWERFUL STORIES.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              I&apos;m Saif_Xeditz, an independent video editor specializing in motion graphics,
              gaming content, cinematic edits, and business videos that capture attention and
              bring ideas to life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center gap-2 bg-[#B6FF00] px-7 py-4 text-xs font-semibold tracking-wider text-[#050505] transition-all duration-200 hover:bg-[#c8ff3d] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#272727] bg-[#101010]/70 px-7 py-4 text-xs font-semibold tracking-wider text-white backdrop-blur-sm transition-colors duration-200 hover:border-[#B6FF00] hover:text-[#B6FF00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
              >
                <span>CHAT ON WHATSAPP</span>
              </a>
            </motion.div>
          </div>

          {/* Right Showreel Trigger */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="flex lg:col-span-4 lg:justify-end"
          >
            <button
              type="button"
              onClick={onPlayShowreel}
              data-cursor="PLAY"
              className="group flex items-center gap-4 border border-white/15 bg-[#101010]/75 px-5 py-4 text-left backdrop-blur-md transition-all duration-200 hover:border-[#B6FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#B6FF00] text-[#050505] transition-transform duration-200 group-hover:scale-110">
                <Play className="h-5 w-5 fill-current translate-x-0.5" aria-hidden="true" />
              </span>
              <div>
                <span className="block font-display text-sm font-bold tracking-wide text-white">
                  PLAY SHOWREEL
                </span>
                <span className="mt-0.5 block font-mono-tech text-[11px] text-[#A1A1AA]">
                  Demo Cut · 01:12
                </span>
              </div>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Subtle Timeline Bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <div className="hidden sm:flex items-center gap-6 font-mono-tech text-[11px] text-[#A1A1AA]">
            <span>Motion Graphics</span>
            <span aria-hidden="true">·</span>
            <span>Gaming Edits</span>
            <span aria-hidden="true">·</span>
            <span>Commercials &amp; Reels</span>
          </div>

          <button
            type="button"
            onClick={() => {
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] text-[#A1A1AA] transition-colors hover:text-[#B6FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
          >
            <span>SCROLL</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
