import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/portfolioData';
import PortfolioSvgText, { type PortfolioSvgTextHandle } from './PortfolioSvgText';

gsap.registerPlugin(ScrollTrigger);

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  color: string;
  opacity: number;
  duration: number;
  delay: number;
}

const BG_PARTICLES: ParticleSpec[] = [
  { id: 1, left: '12%', top: '24%', size: 4, color: '#38BDF8', opacity: 0.42, duration: 7.5, delay: 0 },
  { id: 2, left: '22%', top: '58%', size: 3, color: '#FF00C8', opacity: 0.36, duration: 8.2, delay: 0.8 },
  { id: 3, left: '34%', top: '18%', size: 5, color: '#00E5FF', opacity: 0.28, duration: 9.0, delay: 1.5 },
  { id: 4, left: '48%', top: '12%', size: 3, color: '#FFFFFF', opacity: 0.38, duration: 6.8, delay: 0.4 },
  { id: 5, left: '66%', top: '22%', size: 4, color: '#A400FF', opacity: 0.4, duration: 8.6, delay: 1.1 },
  { id: 6, left: '78%', top: '42%', size: 3, color: '#38BDF8', opacity: 0.34, duration: 7.2, delay: 0.6 },
  { id: 7, left: '86%', top: '26%', size: 5, color: '#FF00C8', opacity: 0.3, duration: 9.4, delay: 1.9 },
  { id: 8, left: '92%', top: '62%', size: 4, color: '#00E5FF', opacity: 0.35, duration: 7.8, delay: 0.3 },
];

const FG_PARTICLES: ParticleSpec[] = [
  { id: 11, left: '8%', top: '46%', size: 5, color: '#FF00C8', opacity: 0.26, duration: 6.5, delay: 0.2 },
  { id: 12, left: '19%', top: '76%', size: 7, color: '#A400FF', opacity: 0.2, duration: 8.4, delay: 1.0 },
  { id: 13, left: '74%', top: '68%', size: 6, color: '#FF0099', opacity: 0.24, duration: 7.1, delay: 0.5 },
  { id: 14, left: '88%', top: '52%', size: 4, color: '#38BDF8', opacity: 0.28, duration: 6.9, delay: 1.3 },
  { id: 15, left: '41%', top: '82%', size: 5, color: '#00E5FF', opacity: 0.22, duration: 7.9, delay: 0.7 },
  { id: 16, left: '61%', top: '78%', size: 4, color: '#FF9EE8', opacity: 0.26, duration: 6.2, delay: 1.6 },
];

export default function HeroBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgTextRef = useRef<PortfolioSvgTextHandle>(null);

  // Separate transform wrappers prevent conflicts between entrance, idle, parallax & scroll
  const bgScrollRef = useRef<HTMLDivElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const bgEntranceRef = useRef<HTMLDivElement>(null);

  const atmosphereRef = useRef<HTMLDivElement>(null);
  const envLightRef = useRef<HTMLDivElement>(null);

  const textScrollRef = useRef<HTMLDivElement>(null);
  const textParallaxRef = useRef<HTMLDivElement>(null);

  const lizardScrollRef = useRef<HTMLDivElement>(null);
  const lizardParallaxRef = useRef<HTMLDivElement>(null);
  const lizardIdleRef = useRef<HTMLDivElement>(null);
  const lizardEntranceRef = useRef<HTMLDivElement>(null);

  const fgParallaxRef = useRef<HTMLDivElement>(null);
  const fgLightingRef = useRef<HTMLDivElement>(null);

  const [assetFailed, setAssetFailed] = useState(false);

  // Start synchronized 6-layer GSAP master timeline when hero mounts / assets ready
  useEffect(() => {
    if (assetFailed) return;
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let cancelled = false;
    let idleTween: gsap.core.Tween | null = null;
    let masterTl: gsap.core.Timeline | null = null;
    const particleTweens: gsap.core.Tween[] = [];

    const ctx = gsap.context(() => {
      // Gentle atmospheric drifting particles (ultra-subtle GPU transforms)
      if (!reducedMotion) {
        section.querySelectorAll<HTMLElement>('.hero-particle').forEach((el, idx) => {
          const spec = [...BG_PARTICLES, ...FG_PARTICLES][idx];
          if (!spec) return;
          particleTweens.push(
            gsap.to(el, {
              y: -14 - (idx % 3) * 6,
              x: idx % 2 === 0 ? 8 : -8,
              opacity: spec.opacity * 1.35,
              duration: spec.duration,
              delay: spec.delay,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            })
          );
        });
      }

      if (reducedMotion) {
        // Jump straight to approved completed hero composition
        gsap.set(bgEntranceRef.current, {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px) brightness(100%)',
        });
        gsap.set(atmosphereRef.current, { opacity: 1 });
        gsap.set(envLightRef.current, { opacity: 1 });
        gsap.set(lizardEntranceRef.current, {
          yPercent: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          filter: 'blur(0px)',
        });
        gsap.set(fgLightingRef.current, { opacity: 1 });
        svgTextRef.current?.setCompletedState();
        return;
      }

      // Immediately set initial states before first animation frame (prevent FOUC)
      gsap.set(bgEntranceRef.current, {
        opacity: 0,
        scale: 1.12,
        filter: 'blur(10px) brightness(45%)',
      });
      gsap.set(atmosphereRef.current, { opacity: 0 });
      gsap.set(envLightRef.current, { opacity: 0 });
      gsap.set(lizardEntranceRef.current, {
        yPercent: 110,
        scale: 0.88,
        rotation: -3,
        opacity: 0,
        filter: 'blur(6px)',
      });
      gsap.set(fgLightingRef.current, { opacity: 0 });

      const startMasterTimeline = () => {
        if (cancelled) return;

        masterTl = gsap.timeline({
          defaults: { overwrite: 'auto' },
          onComplete: () => {
            // Continuous ultra-subtle idle floating motion on separate wrapper
            if (lizardIdleRef.current && !cancelled) {
              idleTween = gsap.to(lizardIdleRef.current, {
                y: -5,
                duration: 4.8,
                ease: 'sine.inOut',
                repeat: -1,
                yoyo: true,
              });
            }
          },
        });

        // ── PHASE 01 (0.0s → 1.5s): Cinematic Background Reveal ──────────────
        masterTl.to(
          bgEntranceRef.current,
          {
            opacity: 1,
            scale: 1,
            filter: 'blur(0px) brightness(100%)',
            duration: 1.5,
            ease: 'power3.out',
          },
          0
        );
        masterTl.to(
          atmosphereRef.current,
          { opacity: 1, duration: 1.3, ease: 'power2.out' },
          0.25
        );

        // ── PHASE 02 (0.8s → ~3.55s): Real-Time SVG Pencil Writing ───────────
        const writingTl = svgTextRef.current?.buildWritingTimeline();
        if (writingTl) {
          masterTl.add(writingTl, 0.8);
        }

        // ── PHASE 03 (1.2s → 3.2s): Lizard Cinematic Upward Entrance ─────────
        // Controlled subtle overshoot then silky landing
        masterTl
          .to(
            lizardEntranceRef.current,
            {
              yPercent: -2.5,
              scale: 1.015,
              rotation: 0.5,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 1.45,
              ease: 'power3.out',
            },
            1.2
          )
          .to(
            lizardEntranceRef.current,
            {
              yPercent: 0,
              scale: 1,
              rotation: 0,
              duration: 0.55,
              ease: 'power2.out',
            },
            2.65
          );

        // ── PHASE 04 (3.4s → 4.2s+): Typography Colour Fill & Light Sweep ────
        const fillTl = svgTextRef.current?.buildColorFillTimeline();
        if (fillTl) {
          masterTl.add(fillTl, 3.35);
        }

        // ── PHASE 05 (3.8s → 4.5s): Final Cinematic Settle ───────────────────
        masterTl.to(
          envLightRef.current,
          { opacity: 1, duration: 0.75, ease: 'power2.out' },
          3.75
        );
        masterTl.to(
          fgLightingRef.current,
          { opacity: 1, duration: 0.7, ease: 'power2.out' },
          3.8
        );
      };

      // Wait briefly for webfont & hero images so Anton glyph bbox measurement is exact
      const waitFonts = document.fonts?.ready ?? Promise.resolve();
      const timeoutFallback = new Promise<void>((resolve) => {
        window.setTimeout(resolve, 450);
      });
      Promise.race([waitFonts, timeoutFallback]).then(() => {
        // Give React one microtask/frame to resolve SVG letter stroke bboxes
        requestAnimationFrame(() => requestAnimationFrame(startMasterTimeline));
      });

      // ── Subtle Scroll-Based Depth Transition (never locks or restarts intro) ─
      const scrollTriggerConfig: ScrollTrigger.Vars = {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      };

      gsap.to(bgScrollRef.current, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: scrollTriggerConfig,
      });

      gsap.to(textScrollRef.current, {
        yPercent: -4,
        scale: 0.985,
        ease: 'none',
        scrollTrigger: scrollTriggerConfig,
      });

      gsap.to(lizardScrollRef.current, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: scrollTriggerConfig,
      });
    }, section);

    // ── Desktop Mouse Interactive Depth Parallax (gsap.quickTo) ──────────────
    let cleanupParallax: (() => void) | undefined;
    if (isDesktopPointer && !reducedMotion) {
      const bgX = gsap.quickTo(bgParallaxRef.current, 'x', { duration: 0.85, ease: 'power3.out' });
      const bgY = gsap.quickTo(bgParallaxRef.current, 'y', { duration: 0.85, ease: 'power3.out' });
      const txX = gsap.quickTo(textParallaxRef.current, 'x', { duration: 0.75, ease: 'power3.out' });
      const txY = gsap.quickTo(textParallaxRef.current, 'y', { duration: 0.75, ease: 'power3.out' });
      const lzX = gsap.quickTo(lizardParallaxRef.current, 'x', { duration: 0.65, ease: 'power3.out' });
      const lzY = gsap.quickTo(lizardParallaxRef.current, 'y', { duration: 0.65, ease: 'power3.out' });
      const fgX = gsap.quickTo(fgParallaxRef.current, 'x', { duration: 0.55, ease: 'power3.out' });
      const fgY = gsap.quickTo(fgParallaxRef.current, 'y', { duration: 0.55, ease: 'power3.out' });

      const onMove = (e: MouseEvent) => {
        const rect = section.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 .. 1
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

        // Exact depth budgets requested: bg 8px, text 12px, lizard 18px, fg particles 24px
        bgX(nx * -8);
        bgY(ny * -5);
        txX(nx * -12);
        txY(ny * -8);
        lzX(nx * 18);
        lzY(ny * 10);
        fgX(nx * 24);
        fgY(ny * 14);
      };

      const onLeave = () => {
        bgX(0);
        bgY(0);
        txX(0);
        txY(0);
        lzX(0);
        lzY(0);
        fgX(0);
        fgY(0);
      };

      section.addEventListener('mousemove', onMove, { passive: true });
      section.addEventListener('mouseleave', onLeave, { passive: true });
      cleanupParallax = () => {
        section.removeEventListener('mousemove', onMove);
        section.removeEventListener('mouseleave', onLeave);
      };
    }

    return () => {
      cancelled = true;
      cleanupParallax?.();
      idleTween?.kill();
      masterTl?.kill();
      particleTweens.forEach((t) => t.kill());
      ctx.revert();
    };
  }, [assetFailed]);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Opening Portfolio Artwork"
      className="relative w-full overflow-hidden bg-[#0A0A23]"
    >
      {/* Layer 1: Dark Navy Base Canvas */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0A23]">
        {assetFailed ? (
          <img
            src={siteConfig.heroBanner}
            alt={siteConfig.heroBannerAlt}
            width={1376}
            height={768}
            referrerPolicy="no-referrer"
            className="block h-full w-full object-cover object-center"
          />
        ) : (
          <>
            {/* Layer 2: Cinematic Neon Jungle Environment (scroll → parallax → entrance wrappers) */}
            <div
              ref={bgScrollRef}
              className="absolute inset-0 h-full w-full will-change-transform"
            >
              <div
                ref={bgParallaxRef}
                className="absolute inset-[-14px] will-change-transform"
              >
                <div
                  ref={bgEntranceRef}
                  className="h-full w-full will-change-transform"
                >
                  <img
                    src={siteConfig.heroBackground}
                    alt=""
                    aria-hidden="true"
                    width={1376}
                    height={768}
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setAssetFailed(true)}
                    draggable={false}
                    className="block h-full w-full select-none object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Layer 3: Atmospheric Lighting & Floating Background Particles */}
            <div
              ref={atmosphereRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 55% 48% at 50% 28%, rgba(0, 180, 255, 0.22), transparent 72%), radial-gradient(ellipse 46% 38% at 18% 78%, rgba(255, 0, 200, 0.16), transparent 70%), radial-gradient(ellipse 44% 38% at 84% 75%, rgba(164, 0, 255, 0.18), transparent 70%)',
                }}
              />
              {BG_PARTICLES.map((p) => (
                <span
                  key={p.id}
                  className="hero-particle absolute rounded-full will-change-transform"
                  style={{
                    left: p.left,
                    top: p.top,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    backgroundColor: p.color,
                    opacity: p.opacity,
                    boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
                  }}
                />
              ))}
            </div>

            {/* Subtle Phase 05 environmental lighting lift */}
            <div
              ref={envLightRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 68% 42% at 50% 52%, rgba(255, 0, 200, 0.09), transparent 70%)',
              }}
            />

            {/* Layer 4: Giant PORTFOLIO SVG Typography (BEHIND the lizard) */}
            <div
              ref={textScrollRef}
              className="pointer-events-none absolute inset-0 z-10 h-full w-full will-change-transform"
            >
              <div
                ref={textParallaxRef}
                className="absolute inset-0 h-full w-full will-change-transform"
              >
                <PortfolioSvgText ref={svgTextRef} />
              </div>
            </div>

            {/* Layer 5: Transparent Foreground Lizard Character (scroll → parallax → idle → entrance) */}
            <div
              ref={lizardScrollRef}
              className="pointer-events-none absolute inset-0 z-20 h-full w-full will-change-transform"
            >
              <div
                ref={lizardParallaxRef}
                className="absolute inset-0 h-full w-full will-change-transform"
              >
                <div
                  ref={lizardIdleRef}
                  className="h-full w-full will-change-transform"
                >
                  <div
                    ref={lizardEntranceRef}
                    className="h-full w-full origin-bottom will-change-transform"
                  >
                    <img
                      src={siteConfig.heroLizardCutout}
                      alt={siteConfig.heroBannerAlt}
                      width={1376}
                      height={768}
                      fetchPriority="high"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setAssetFailed(true)}
                      draggable={false}
                      className="block h-full w-full select-none object-cover object-center drop-shadow-[0_18px_36px_rgba(10,0,28,0.6)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Layer 6: Foreground Subtle Atmospheric Particles & Lighting Rim */}
            <div
              ref={fgParallaxRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 overflow-hidden will-change-transform"
            >
              <div ref={fgLightingRef} className="absolute inset-0">
                {FG_PARTICLES.map((p) => (
                  <span
                    key={p.id}
                    className="hero-particle absolute rounded-full blur-[0.5px] will-change-transform"
                    style={{
                      left: p.left,
                      top: p.top,
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                      backgroundColor: p.color,
                      opacity: p.opacity,
                      boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
                    }}
                  />
                ))}
                {/* Subtle pink/purple rim haze along bottom edges */}
                <div
                  className="absolute inset-x-0 bottom-0 h-[22%]"
                  style={{
                    background:
                      'radial-gradient(ellipse 60% 100% at 50% 100%, rgba(164, 0, 255, 0.14), transparent 72%)',
                  }}
                />
              </div>
            </div>
          </>
        )}

        {/* Seamless bottom gradient blend into #0A0A23 page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-[14%] bg-gradient-to-t from-[#0A0A23] via-[#0A0A23]/45 to-transparent"
        />

        {/* Fallback artwork when JavaScript is disabled */}
        <noscript>
          <img
            src={siteConfig.heroBanner}
            alt={siteConfig.heroBannerAlt}
            className="absolute inset-0 z-50 h-full w-full object-cover object-center"
          />
        </noscript>
      </div>
    </section>
  );
}
