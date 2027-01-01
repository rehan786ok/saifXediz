import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import type { SiteConfig } from '../config/portfolioConfig';
import { buildWhatsAppUrl, formatTimecode } from '../utils/media';
import { CanvasMotionPreview } from './CanvasMotionPreview';
import { OrbitalMotionGlyph } from './MotionEffects';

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

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 24 });
  const sy = useSpring(my, { stiffness: 120, damping: 24 });
  const cardX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const cardY = useTransform(sy, [-0.5, 0.5], [-8, 8]);
  const glyphX = useTransform(sx, [-0.5, 0.5], [14, -14]);
  const glyphY = useTransform(sy, [-0.5, 0.5], [10, -10]);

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
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-gradient-to-b from-[#FFFFFF] via-[#FAF8FF] to-[#F3EEFF] pt-24 pb-8 md:pt-28 md:pb-10"
    >
      {/* Ambient Floating Violet Motion Graphics Orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-orb-a absolute -top-24 -right-16 h-[460px] w-[460px] rounded-full bg-[#A855F7]/18 blur-[110px]" />
        <div className="animate-orb-b absolute bottom-8 -left-24 h-[420px] w-[420px] rounded-full bg-[#7C3AED]/14 blur-[110px]" />
        <div className="absolute inset-0 studio-grid-light opacity-85" />
      </div>

      {/* Main Split-Screen Hero */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 font-mono-tech text-xs font-medium tracking-[0.18em] text-[#7C3AED]"
            >
              {config.heroLabel}
            </motion.p>

            <h1 className="font-display text-[clamp(2.55rem,5.4vw,4.7rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#110E1B] [text-wrap:balance]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  I TURN RAW
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                >
                  FOOTAGE INTO
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block bg-gradient-to-r from-[#5B21B6] via-[#7C3AED] to-[#A855F7] bg-clip-text text-transparent"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  POWERFUL STORIES.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#524B68] sm:text-lg"
            >
              I&apos;m Saif_Xeditz, an independent video editor specializing in motion graphics,
              gaming content, cinematic edits, and business videos that capture attention and
              bring ideas to life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-7 py-4 text-xs font-semibold tracking-wider text-white shadow-[0_14px_32px_-12px_rgba(124,58,237,0.75)] transition-all duration-200 hover:bg-[#6D28D9] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D8CCF5] bg-white/90 px-7 py-4 text-xs font-semibold tracking-wider text-[#110E1B] transition-all duration-200 hover:border-[#7C3AED] hover:text-[#7C3AED] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
              >
                <span>CHAT ON WHATSAPP</span>
              </a>
            </motion.div>
          </div>

          {/* Right Motion-Graphics Showreel Frame */}
          <div className="relative lg:col-span-6">
            {/* Rotating Orbital Violet Keyframe SVG */}
            <motion.div
              style={{ x: glyphX, y: glyphY }}
              className="pointer-events-none absolute -top-12 -right-8 hidden h-56 w-56 sm:block lg:h-64 lg:w-64"
            >
              <OrbitalMotionGlyph />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ x: cardX, y: cardY }}
              className="relative overflow-hidden rounded-2xl border border-[#E6E0F5] bg-white p-2.5 shadow-studio"
            >
              <button
                type="button"
                onClick={onPlayShowreel}
                data-cursor="PLAY"
                className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#110B22] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
              >
                <img
                  src={config.heroImage}
                  alt="Saif_Xeditz cinematic showreel editing suite preview"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-78 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 opacity-48 mix-blend-screen">
                  <CanvasMotionPreview theme="motion-prism" showreelMode variant="dark" />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110B22]/85 via-transparent to-[#110B22]/30"
                  aria-hidden="true"
                />

                {/* Top Viewport Reel Frame Metadata */}
                <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono-tech tracking-[0.14em] text-white/90">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#A855F7] animate-pulse" aria-hidden="true" />
                    REC · 24 FPS
                  </span>
                  <span className="tabular-nums">{formatTimecode(timeSeconds)}</span>
                </div>

                {/* Center Floating Play Control */}
                <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#6D28D9] shadow-2xl transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#7C3AED] group-hover:text-white">
                    <Play className="h-6 w-6 fill-current translate-x-0.5" />
                  </span>
                </span>

                {/* Bottom Showreel Caption */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <span className="block font-display text-sm sm:text-base font-bold tracking-wide">
                      PLAY SHOWREEL
                    </span>
                    <span className="block font-mono-tech text-[11px] text-white/80">
                      Demo Cut · 01:12
                    </span>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#DDD6FE]">4K MASTER</span>
                </div>
              </button>

              {/* Smooth Bottom Keyframe Waveform Strip inside card */}
              <div className="mt-2.5 flex items-center justify-between px-2 py-1.5">
                <div className="flex items-center gap-1" aria-hidden="true">
                  {[12, 22, 16, 28, 18, 32, 20, 14, 26, 18, 24, 15, 29, 17].map((h, i) => (
                    <motion.span
                      key={i}
                      className="w-[3px] rounded-full bg-gradient-to-t from-[#5B21B6] to-[#A855F7]"
                      animate={{ height: [Math.round(h * 0.45), h, Math.round(h * 0.5)] }}
                      transition={{
                        duration: 1.4 + (i % 4) * 0.25,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 0.08,
                      }}
                    />
                  ))}
                </div>
                <span className="font-mono-tech text-[11px] text-[#524B68]">
                  Motion Graphics · Color · Sound
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Disciplines & Scroll Trigger */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between border-t border-[#E6E0F5] pt-4">
          <div className="hidden sm:flex items-center gap-6 font-mono-tech text-[11px] text-[#524B68]">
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
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-medium tracking-[0.14em] text-[#524B68] transition-colors hover:text-[#7C3AED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
          >
            <span>SCROLL</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
