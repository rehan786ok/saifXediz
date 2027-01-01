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

    const totalMs = 1350;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / totalMs);
      // Smooth ease-out curve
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
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#050505] px-6 py-8 md:px-12 md:py-10"
        >
          {/* Top timeline header */}
          <div className="flex items-center justify-between border-b border-[#272727] pb-4 text-[11px] font-mono-tech tracking-[0.16em] text-[#A1A1AA]">
            <span>RENDERING EXPERIENCE</span>
            <span>{timecode}</span>
          </div>

          {/* Center wordmark */}
          <div className="flex flex-col items-center justify-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white"
            >
              Saif_<span className="text-[#B6FF00]">X</span>editz
            </motion.div>

            {/* Rendering progress bar & subtle timeline tracks */}
            <div className="w-full max-w-md space-y-2.5">
              <div className="relative h-[2px] w-full overflow-hidden bg-[#272727]">
                <motion.div
                  className="h-full bg-[#B6FF00]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="relative flex items-center justify-between pt-1">
                {Array.from({ length: 13 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-px ${idx % 4 === 0 ? 'h-2.5 bg-[#A1A1AA]/70' : 'h-1.5 bg-[#272727]'}`}
                  />
                ))}
                <span
                  className="absolute top-0 h-3.5 w-[2px] bg-[#B6FF00] transition-transform duration-75"
                  style={{ left: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Bottom percentage */}
          <div className="flex items-end justify-between border-t border-[#272727] pt-4">
            <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#A1A1AA]">
              24 FPS · 4K MASTER
            </span>
            <span className="font-display text-3xl md:text-5xl font-bold tabular-nums text-white">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
