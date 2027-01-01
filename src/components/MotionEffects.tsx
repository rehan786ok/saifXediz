import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin top royal-purple scroll progress bar for silky reading feedback */
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 inset-x-0 z-[100] h-[3px] bg-gradient-to-r from-[#5B21B6] via-[#7C3AED] to-[#A855F7]"
    />
  );
}

/** Floating decorative SVG orbital keyframe graphic for motion-studio elegance */
export function OrbitalMotionGlyph({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 260 260"
        className="h-full w-full animate-spin-slow"
        fill="none"
      >
        <circle
          cx="130"
          cy="130"
          r="116"
          stroke="url(#violetRing)"
          strokeWidth="1.2"
          strokeDasharray="10 10"
        />
        <ellipse
          cx="130"
          cy="130"
          rx="116"
          ry="46"
          transform="rotate(28 130 130)"
          stroke="rgba(124,58,237,0.28)"
          strokeWidth="1.2"
        />
        <ellipse
          cx="130"
          cy="130"
          rx="116"
          ry="46"
          transform="rotate(-32 130 130)"
          stroke="rgba(168,85,247,0.25)"
          strokeWidth="1.2"
        />
        <circle cx="246" cy="130" r="5" fill="#7C3AED" />
        <circle cx="14" cy="130" r="3.5" fill="#A855F7" />
        <defs>
          <linearGradient id="violetRing" x1="0" y1="0" x2="260" y2="260">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#A855F7" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#5B21B6" stopOpacity="0.55" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
