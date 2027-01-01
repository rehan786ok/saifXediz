import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Instagram, ExternalLink } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';

const SKILLS = [
  'Gaming Video Editing',
  'Challenge Video Editing',
  'Motion Graphics',
  'YouTube Video Editing',
  'Creative Storytelling',
  'Sound Design',
  'Visual Effects',
  'Colour Grading',
];

export default function AboutMeSection() {
  const counterRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(counterRef, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setCount(3);
      return;
    }

    const target = 3;
    const duration = 950;
    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView]);

  return (
    <section
      id="about"
      aria-label="About Me"
      className="w-full scroll-mt-[70px] bg-[#0A0A23] px-4 py-16 md:px-[30px] md:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
        className="mx-auto w-full max-w-[1040px]"
      >
        {/* Section Heading */}
        <h2 className="text-gradient-brand text-center text-[clamp(28px,3.6vw,32px)] font-bold leading-[1.25] tracking-tight">
          About Me
        </h2>

        {/* Compact balanced card surface matching #0A0A23 theme */}
        <div className="mt-10 rounded-[20px] border border-[#A400FF]/25 bg-[#0F0F2E]/75 p-6 shadow-[0_20px_60px_-20px_rgba(164,0,255,0.28)] sm:p-8 md:p-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-10">
            {/* Left: Main Title, Description & Instagram CTA */}
            <div className="min-w-0 flex-1">
              <h3 className="text-[clamp(24px,3.2vw,30px)] font-bold leading-[1.3] text-white">
                Hey, I&apos;m{' '}
                <span className="text-gradient-brand">{siteConfig.brandName}</span>.
              </h3>

              <div className="mt-4 space-y-4 text-[15px] font-normal leading-[1.7] text-[#D1D1DC] md:text-[16px]">
                <p>
                  I&apos;m a professional video editor from India with 3 years of
                  experience in creating engaging and high-energy video content. I
                  specialize in gaming videos, challenge videos, motion graphics
                  and creative storytelling.
                </p>
                <p>
                  From perfectly timed cuts and dynamic transitions to impactful
                  sound design and visual effects, I focus on keeping viewers
                  entertained from the first second to the last.
                </p>
                <p>
                  My goal is to transform raw footage into exciting, memorable
                  videos that connect with audiences.
                </p>
              </div>

              {/* Instagram CTA Button */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <motion.a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background:
                      'linear-gradient(90deg, #833AB4 0%, #E1306C 52%, #F77737 100%)',
                  }}
                  className="inline-flex h-[48px] items-center gap-2.5 rounded-full px-6 text-[15px] font-semibold text-white shadow-[0_10px_30px_-8px_rgba(225,48,108,0.6)] transition-shadow duration-300 hover:shadow-[0_14px_36px_-6px_rgba(225,48,108,0.78)] sm:text-[16px]"
                >
                  <Instagram size={20} className="shrink-0" />
                  <span>Follow Me on Instagram</span>
                  <ExternalLink size={14} className="shrink-0 opacity-85" />
                </motion.a>

                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] font-medium text-[#C49BFF] transition-colors duration-200 hover:text-[#FF00C8]"
                >
                  {siteConfig.instagramHandle}
                </a>
              </div>
            </div>

            {/* Right: Animated 3+ Experience Highlight Counter */}
            <div
              ref={counterRef}
              className="flex shrink-0 flex-col items-center justify-center rounded-[18px] border border-[#A400FF]/35 bg-[#0A0A23]/80 px-8 py-7 text-center shadow-[inset_0_0_24px_rgba(164,0,255,0.12)] md:w-[220px]"
            >
              <span
                aria-label="3+ Years of Experience"
                className="text-gradient-brand tabular-nums text-[56px] font-extrabold leading-none tracking-tight sm:text-[64px]"
              >
                {count}+
              </span>
              <span className="mt-2.5 text-[14px] font-medium leading-[1.4] text-[#D1D1DC]">
                Years of Experience
              </span>
            </div>
          </div>

          {/* Rounded Skill Tags with Staggered Entrance */}
          <div className="mt-9 border-t border-white/10 pt-7">
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {SKILLS.map((skill, idx) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 14, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.055,
                    ease: [0.215, 0.61, 0.355, 1],
                  }}
                  className="rounded-full border border-[#A400FF]/40 bg-[#0A0A23]/90 px-4 py-2 text-[13px] font-medium text-[#EFEFFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF00C8]/75 hover:bg-[#1A1344] hover:text-white hover:shadow-[0_6px_18px_-6px_rgba(255,0,200,0.45)] sm:text-[14px]"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
