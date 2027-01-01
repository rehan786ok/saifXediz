import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { formatTimecode } from '../utils/media';

interface LoadingSequenceProps {
  onComplete: () => void;
}

export function LoadingSequence({ onComplete }: LoadingSequenceProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setDone(true);
      onComplete();
      return;
    }

    const totalMs = 1300;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / totalMs);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const timecode = formatTimecode((progress / 100) * 60);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#FFFFFF] px-6 py-8 md:px-12 md:py-10"
        >
          {/* Ambient violet aura */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7C3AED]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex items-center justify-between border-b border-[#E6E0F5] pb-4 text-[11px] font-mono-tech tracking-[0.16em] text-[#524B68]">
            <span>RENDERING EXPERIENCE</span>
            <span>{timecode}</span>
          </div>

          <div className="relative flex flex-col items-center justify-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#110E1B]"
            >
              Saif_<span className="text-[#7C3AED]">X</span>editz
            </motion.div>

            <div className="w-full max-w-md space-y-2.5">
              <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#EDE9FE]">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#5B21B6] via-[#7C3AED] to-[#A855F7]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="relative flex items-center justify-between pt-1">
                {Array.from({ length: 13 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-px ${idx % 4 === 0 ? 'h-2.5 bg-[#7C3AED]/55' : 'h-1.5 bg-[#E6E0F5]'}`}
                  />
                ))}
                <span
                  className="absolute top-0 h-3.5 w-[2px] bg-[#7C3AED] transition-transform duration-75"
                  style={{ left: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="relative flex items-end justify-between border-t border-[#E6E0F5] pt-4">
            <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#524B68]">
              24 FPS · 4K MASTER
            </span>
            <span className="font-display text-3xl md:text-5xl font-bold tabular-nums text-[#7C3AED]">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
