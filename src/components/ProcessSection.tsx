import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { SiteConfig } from '../config/portfolioConfig';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  config: SiteConfig;
}

export function ProcessSection({ config }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const playheadRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section.querySelector('[data-timeline-track]'),
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.4,
            },
          }
        );
      }

      if (playheadRef.current) {
        gsap.fromTo(
          playheadRef.current,
          { top: '0%' },
          {
            top: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: section.querySelector('[data-timeline-track]'),
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.4,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('[data-process-step]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.25, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative border-b border-[#272727] bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Sticky Title Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="mb-3 font-mono-tech text-xs tracking-[0.18em] text-[#B6FF00]">
                MY PROCESS
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.04] tracking-tight text-white [text-wrap:balance]">
                FROM IDEA TO FINAL FRAME.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                A clear, structured post-production workflow inspired by professional
                non-linear editing timelines—so you always know what happens next.
              </p>

              {/* Subtle ruler tick graphic */}
              <div className="mt-8 hidden lg:block border-t border-[#272727] pt-4">
                <div className="flex items-end justify-between">
                  {Array.from({ length: 19 }).map((_, i) => (
                    <span
                      key={i}
                      className={`w-px ${
                        i % 6 === 0
                          ? 'h-4 bg-[#B6FF00]'
                          : i % 3 === 0
                          ? 'h-2.5 bg-white/40'
                          : 'h-1.5 bg-[#272727]'
                      }`}
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between font-mono-tech text-[10px] text-[#A1A1AA]">
                  <span>00:00:00</span>
                  <span>03:00:00</span>
                  <span>06:00:00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Animated Editing Timeline */}
          <div className="relative lg:col-span-8" data-timeline-track>
            {/* Vertical Track Rail */}
            <div
              className="absolute top-0 bottom-0 left-5 w-[2px] bg-[#272727] sm:left-6"
              aria-hidden="true"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full origin-top bg-[#B6FF00]"
              />
              <div
                ref={playheadRef}
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-[#050505] bg-[#B6FF00]"
              />
            </div>

            <div className="space-y-6">
              {config.process.map((step) => (
                <div
                  key={step.number}
                  data-process-step
                  className="relative pl-14 sm:pl-16"
                >
                  {/* Step Marker Node */}
                  <span
                    className="absolute top-7 left-[13px] h-3.5 w-3.5 rounded-full border-2 border-[#B6FF00] bg-[#050505] sm:left-[17px]"
                    aria-hidden="true"
                  />

                  <div className="border border-[#272727] bg-[#101010] p-6 sm:p-8 transition-colors hover:border-[#B6FF00]/50">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech">
                      <span className="text-[#B6FF00]">{step.label}</span>
                      <span className="text-[#A1A1AA]">{step.timecode}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
