import { forwardRef, useImperativeHandle, useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';

export interface PortfolioSvgTextHandle {
  buildWritingTimeline: () => gsap.core.Timeline;
  buildColorFillTimeline: () => gsap.core.Timeline;
  setCompletedState: () => void;
  getRootElement: () => HTMLDivElement | null;
}

interface StrokeSpec {
  d: string;
  maskWidth: number;
  weight?: number;
}

interface LetterSpec {
  char: string;
  cx: number;
  fontSize: number;
  strokes: StrokeSpec[];
}

/**
 * Exact Anton-proportioned horizontal centers inside a 1376 × 768 hero viewBox.
 * Each letter uses normalized [0..1] handwriting centerlines mapped at runtime onto
 * its actual rendered SVG glyph bbox so strokes align pixel-perfectly.
 */
const LETTERS: LetterSpec[] = [
  {
    char: 'P',
    cx: 162,
    fontSize: 455,
    strokes: [
      { d: 'M 0.27 0.02 L 0.27 0.98', maskWidth: 68, weight: 1.0 },
      { d: 'M 0.22 0.08 C 0.88 0.02, 0.92 0.56, 0.24 0.52', maskWidth: 68, weight: 1.3 },
    ],
  },
  {
    char: 'O',
    cx: 312,
    fontSize: 455,
    strokes: [
      {
        d: 'M 0.52 0.04 C 0.14 0.04, 0.16 0.96, 0.50 0.96 C 0.86 0.96, 0.86 0.04, 0.50 0.04',
        maskWidth: 74,
        weight: 1.55,
      },
    ],
  },
  {
    char: 'R',
    cx: 462,
    fontSize: 455,
    strokes: [
      { d: 'M 0.25 0.02 L 0.25 0.98', maskWidth: 68, weight: 0.95 },
      { d: 'M 0.22 0.08 C 0.86 0.04, 0.86 0.50, 0.26 0.49', maskWidth: 66, weight: 1.1 },
      { d: 'M 0.50 0.48 C 0.72 0.62, 0.76 0.78, 0.82 0.98', maskWidth: 68, weight: 0.85 },
    ],
  },
  {
    char: 'T',
    cx: 604,
    fontSize: 455,
    strokes: [
      { d: 'M 0.04 0.10 L 0.96 0.10', maskWidth: 76, weight: 0.85 },
      { d: 'M 0.50 0.08 L 0.50 0.98', maskWidth: 70, weight: 0.95 },
    ],
  },
  {
    char: 'F',
    cx: 734,
    fontSize: 455,
    strokes: [
      { d: 'M 0.27 0.02 L 0.27 0.98', maskWidth: 68, weight: 0.95 },
      { d: 'M 0.22 0.10 L 0.94 0.10', maskWidth: 72, weight: 0.7 },
      { d: 'M 0.22 0.48 L 0.84 0.48', maskWidth: 68, weight: 0.65 },
    ],
  },
  {
    char: 'O',
    cx: 878,
    fontSize: 455,
    strokes: [
      {
        d: 'M 0.52 0.04 C 0.14 0.04, 0.16 0.96, 0.50 0.96 C 0.86 0.96, 0.86 0.04, 0.50 0.04',
        maskWidth: 74,
        weight: 1.5,
      },
    ],
  },
  {
    char: 'L',
    cx: 1016,
    fontSize: 455,
    strokes: [
      { d: 'M 0.28 0.02 L 0.28 0.94', maskWidth: 70, weight: 0.95 },
      { d: 'M 0.22 0.90 L 0.92 0.90', maskWidth: 76, weight: 0.75 },
    ],
  },
  {
    char: 'I',
    cx: 1114,
    fontSize: 455,
    strokes: [{ d: 'M 0.50 0.02 L 0.50 0.98', maskWidth: 80, weight: 0.75 }],
  },
  {
    char: 'O',
    cx: 1218,
    fontSize: 455,
    strokes: [
      {
        d: 'M 0.52 0.04 C 0.14 0.04, 0.16 0.96, 0.50 0.96 C 0.86 0.96, 0.86 0.04, 0.50 0.04',
        maskWidth: 74,
        weight: 1.55,
      },
    ],
  },
];

interface ResolvedStroke {
  key: string;
  letterIdx: number;
  d: string;
  maskWidth: number;
  weight: number;
}

/** Scales normalized [0..1] SVG path coordinates onto an exact letter bbox. */
function mapNormalizedPath(normD: string, x: number, y: number, w: number, h: number): string {
  const padX = Math.max(w * 0.04, 3);
  const padY = Math.max(h * 0.03, 3);
  const rx = x - padX;
  const ry = y - padY;
  const rw = w + padX * 2;
  const rh = h + padY * 2;

  const tokens = normD.trim().split(/\s+/);
  const out: string[] = [];
  let i = 0;
  while (i < tokens.length) {
    const cmd = tokens[i];
    if (cmd === 'M' || cmd === 'L') {
      const nx = parseFloat(tokens[i + 1]);
      const ny = parseFloat(tokens[i + 2]);
      out.push(`${cmd} ${(rx + nx * rw).toFixed(1)} ${(ry + ny * rh).toFixed(1)}`);
      i += 3;
    } else if (cmd === 'C') {
      const x1 = parseFloat(tokens[i + 1]);
      const y1 = parseFloat(tokens[i + 2]);
      const x2 = parseFloat(tokens[i + 3]);
      const y2 = parseFloat(tokens[i + 4]);
      const x3 = parseFloat(tokens[i + 5]);
      const y3 = parseFloat(tokens[i + 6]);
      out.push(
        `C ${(rx + x1 * rw).toFixed(1)} ${(ry + y1 * rh).toFixed(1)} ${(rx + x2 * rw).toFixed(1)} ${(ry + y2 * rh).toFixed(1)} ${(rx + x3 * rw).toFixed(1)} ${(ry + y3 * rh).toFixed(1)}`
      );
      i += 7;
    } else {
      i += 1;
    }
  }
  return out.join(' ');
}

const PortfolioSvgText = forwardRef<PortfolioSvgTextHandle>((_, ref) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const measureRefs = useRef<(SVGTextElement | null)[]>([]);
  const maskPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const pencilPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const pencilTipGroupRef = useRef<SVGGElement>(null);
  const pencilLayerRef = useRef<SVGGElement>(null);
  const colorFillGroupRef = useRef<SVGGElement>(null);
  const whiteBaseGroupRef = useRef<SVGGElement>(null);
  const shadowGroupRef = useRef<SVGGElement>(null);
  const glowGroupRef = useRef<SVGGElement>(null);
  const lightSweepRectRef = useRef<SVGRectElement>(null);

  const [resolvedStrokes, setResolvedStrokes] = useState<ResolvedStroke[]>([]);

  // Compute exact bbox-aligned SVG centerline paths once layout/font are ready
  useLayoutEffect(() => {
    const compute = () => {
      const built: ResolvedStroke[] = [];
      LETTERS.forEach((letter, lIdx) => {
        const textEl = measureRefs.current[lIdx];
        if (!textEl) return;
        let bbox: DOMRect;
        try {
          bbox = textEl.getBBox();
        } catch {
          return;
        }
        if (bbox.width <= 0 || bbox.height <= 0) return;
        letter.strokes.forEach((stroke, sIdx) => {
          built.push({
            key: `${lIdx}-${sIdx}`,
            letterIdx: lIdx,
            d: mapNormalizedPath(stroke.d, bbox.x, bbox.y, bbox.width, bbox.height),
            maskWidth: stroke.maskWidth,
            weight: stroke.weight ?? 1,
          });
        });
      });
      if (built.length > 0) setResolvedStrokes(built);
    };

    compute();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(compute).catch(() => {});
    }
  }, []);

  useImperativeHandle(ref, () => ({
    getRootElement: () => rootRef.current,

    setCompletedState: () => {
      maskPathRefs.current.forEach((p) => {
        if (!p) return;
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: 0 });
      });
      if (pencilLayerRef.current) gsap.set(pencilLayerRef.current, { opacity: 0 });
      if (pencilTipGroupRef.current) gsap.set(pencilTipGroupRef.current, { opacity: 0 });
      if (whiteBaseGroupRef.current) gsap.set(whiteBaseGroupRef.current, { opacity: 0 });
      if (colorFillGroupRef.current) gsap.set(colorFillGroupRef.current, { opacity: 1 });
      if (shadowGroupRef.current) gsap.set(shadowGroupRef.current, { opacity: 1 });
      if (glowGroupRef.current) gsap.set(glowGroupRef.current, { opacity: 0.72 });
      if (lightSweepRectRef.current) gsap.set(lightSweepRectRef.current, { x: 1600, opacity: 0 });
    },

    buildWritingTimeline: () => {
      const tl = gsap.timeline();
      const totalWeight = resolvedStrokes.reduce((acc, s) => acc + s.weight, 0) || 1;
      const writingBudget = 2.65; // Drawn smoothly inside 0.8s → ~3.7s

      // Initialize masks & pencil strokes hidden
      resolvedStrokes.forEach((_, idx) => {
        const maskP = maskPathRefs.current[idx];
        const pencilP = pencilPathRefs.current[idx];
        if (maskP) {
          const len = maskP.getTotalLength();
          gsap.set(maskP, { strokeDasharray: len, strokeDashoffset: len });
        }
        if (pencilP) {
          const len = pencilP.getTotalLength();
          gsap.set(pencilP, { strokeDasharray: len, strokeDashoffset: len, opacity: 0.95 });
        }
      });

      if (pencilLayerRef.current) gsap.set(pencilLayerRef.current, { opacity: 1 });
      if (whiteBaseGroupRef.current) gsap.set(whiteBaseGroupRef.current, { opacity: 0.92 });
      if (colorFillGroupRef.current) gsap.set(colorFillGroupRef.current, { opacity: 0 });
      if (shadowGroupRef.current) gsap.set(shadowGroupRef.current, { opacity: 0.25 });
      if (glowGroupRef.current) gsap.set(glowGroupRef.current, { opacity: 0 });
      if (lightSweepRectRef.current) gsap.set(lightSweepRectRef.current, { x: -320, opacity: 0 });

      const tip = pencilTipGroupRef.current;
      if (tip) {
        gsap.set(tip, { opacity: 0 });
        tl.to(tip, { opacity: 1, duration: 0.14, ease: 'power2.out' }, 0);
      }

      let cursor = 0;
      let prevLetterIdx = -1;

      resolvedStrokes.forEach((stroke, idx) => {
        const maskP = maskPathRefs.current[idx];
        const pencilP = pencilPathRefs.current[idx];
        if (!maskP || !pencilP) return;

        // Subtle natural pause between distinct letters / lifts
        if (prevLetterIdx !== -1 && stroke.letterIdx !== prevLetterIdx) {
          cursor += 0.045;
        } else if (prevLetterIdx !== -1) {
          cursor += 0.02;
        }
        prevLetterIdx = stroke.letterIdx;

        const len = pencilP.getTotalLength();
        const dur = Math.max(0.11, (stroke.weight / totalWeight) * writingBudget);
        const proxy = { progress: 0 };

        tl.to(
          proxy,
          {
            progress: 1,
            duration: dur,
            ease: 'power1.inOut',
            onUpdate: () => {
              const offset = len * (1 - proxy.progress);
              maskP.style.strokeDashoffset = `${offset}`;
              pencilP.style.strokeDashoffset = `${offset}`;
              if (tip) {
                const pt = pencilP.getPointAtLength(len * proxy.progress);
                tip.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
              }
            },
          },
          cursor
        );

        cursor += dur;
      });

      // Fade out glowing pencil tip once final O finishes
      if (tip) {
        tl.to(tip, { opacity: 0, scale: 0.6, duration: 0.28, ease: 'power2.out' }, cursor);
      }

      return tl;
    },

    buildColorFillTimeline: () => {
      const tl = gsap.timeline();

      // Transform white pencil strokes into vibrant white→light-pink→magenta typography
      if (colorFillGroupRef.current) {
        tl.to(colorFillGroupRef.current, { opacity: 1, duration: 0.68, ease: 'power2.inOut' }, 0);
      }
      if (shadowGroupRef.current) {
        tl.to(shadowGroupRef.current, { opacity: 1, duration: 0.65, ease: 'power2.out' }, 0.05);
      }
      if (glowGroupRef.current) {
        tl.to(glowGroupRef.current, { opacity: 0.72, duration: 0.72, ease: 'power2.out' }, 0.08);
      }
      if (pencilLayerRef.current) {
        tl.to(pencilLayerRef.current, { opacity: 0, duration: 0.55, ease: 'power2.out' }, 0.12);
      }
      if (whiteBaseGroupRef.current) {
        tl.to(whiteBaseGroupRef.current, { opacity: 0, duration: 0.55, ease: 'power2.out' }, 0.22);
      }

      // Single 0.7s cinematic light sweep left → right (never repeats)
      if (lightSweepRectRef.current) {
        tl.fromTo(
          lightSweepRectRef.current,
          { x: -300, opacity: 0.95 },
          { x: 1520, opacity: 0.95, duration: 0.72, ease: 'power2.inOut' },
          0.18
        ).to(lightSweepRectRef.current, { opacity: 0, duration: 0.16 }, 0.85);
      }

      return tl;
    },
  }));

  const textProps = {
    y: 492,
    textAnchor: 'middle' as const,
    style: {
      fontFamily: "'Anton', 'Impact', sans-serif",
      fontWeight: 400,
      letterSpacing: '0.015em',
    },
  };

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full select-none will-change-transform"
    >
      <svg
        viewBox="0 0 1376 768"
        preserveAspectRatio="xMidYMid slice"
        className="block h-full w-full overflow-visible"
      >
        <defs>
          {/* Approved white → light pink → vibrant magenta vertical gradient */}
          <linearGradient id="portfolioFillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="42%" stopColor="#FFF0FA" />
            <stop offset="72%" stopColor="#FF9EE8" />
            <stop offset="100%" stopColor="#FF3DC8" />
          </linearGradient>

          {/* Extrusion shadow gradient */}
          <linearGradient id="portfolioShadowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4A0A54" />
            <stop offset="100%" stopColor="#16062E" />
          </linearGradient>

          {/* Light sweep sheen gradient */}
          <linearGradient id="portfolioSweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="42%" stopColor="rgba(255,255,255,0.22)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.92)" />
            <stop offset="58%" stopColor="rgba(255,140,235,0.35)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          {/* Glowing pencil spark tip */}
          <radialGradient id="pencilTipGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="30%" stopColor="#FFE1FA" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#FF00C8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#A400FF" stopOpacity="0" />
          </radialGradient>

          {/* Subtle pencil graphite texture */}
          <filter id="pencilTexture" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" xChannelSelector="R" yChannelSelector="G" />
          </filter>

          {/* Soft atmospheric purple/magenta outer glow */}
          <filter id="portfolioGlow" x="-12%" y="-15%" width="124%" height="130%">
            <feGaussianBlur stdDeviation="14" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
            </feMerge>
          </filter>

          {/* Full word clip path for the light sweep */}
          <clipPath id="portfolioFullClip">
            {LETTERS.map((l, idx) => (
              <text key={idx} x={l.cx} fontSize={l.fontSize} {...textProps}>
                {l.char}
              </text>
            ))}
          </clipPath>

          {/* Individual per-letter animated writing reveal masks */}
          {LETTERS.map((_, lIdx) => (
            <mask key={lIdx} id={`letterMask-${lIdx}`} maskUnits="userSpaceOnUse">
              <rect x="0" y="0" width="1376" height="768" fill="black" />
              {resolvedStrokes
                .filter((s) => s.letterIdx === lIdx)
                .map((s) => {
                  const globalIdx = resolvedStrokes.findIndex((item) => item.key === s.key);
                  return (
                    <path
                      key={s.key}
                      ref={(el) => {
                        maskPathRefs.current[globalIdx] = el;
                      }}
                      d={s.d}
                      fill="none"
                      stroke="white"
                      strokeWidth={s.maskWidth}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  );
                })}
            </mask>
          ))}
        </defs>

        {/* Invisible reference letters used solely to measure exact Anton glyph bboxes */}
        <g opacity="0">
          {LETTERS.map((l, idx) => (
            <text
              key={idx}
              ref={(el) => {
                measureRefs.current[idx] = el;
              }}
              x={l.cx}
              fontSize={l.fontSize}
              {...textProps}
            >
              {l.char}
            </text>
          ))}
        </g>

        {/* Soft purple atmospheric glow behind completed PORTFOLIO */}
        <g ref={glowGroupRef} opacity="0" filter="url(#portfolioGlow)">
          {LETTERS.map((l, idx) => (
            <text
              key={idx}
              x={l.cx}
              fontSize={l.fontSize}
              fill="#FF00C8"
              opacity="0.45"
              {...textProps}
            >
              {l.char}
            </text>
          ))}
        </g>

        {/* 3D dimensional dark extrusion shadows */}
        <g ref={shadowGroupRef} opacity="0">
          {LETTERS.map((l, idx) => (
            <g key={idx} mask={resolvedStrokes.length ? `url(#letterMask-${idx})` : undefined}>
              <text
                x={l.cx - 8}
                y={499}
                fontSize={l.fontSize}
                textAnchor="middle"
                fill="url(#portfolioShadowGrad)"
                style={textProps.style}
              >
                {l.char}
              </text>
              <text
                x={l.cx - 14}
                y={505}
                fontSize={l.fontSize}
                textAnchor="middle"
                fill="#0D031F"
                opacity="0.7"
                style={textProps.style}
              >
                {l.char}
              </text>
            </g>
          ))}
        </g>

        {/* Phase 02 white revealed body (fades smoothly into full color gradient in Phase 04) */}
        <g ref={whiteBaseGroupRef} opacity="0">
          {LETTERS.map((l, idx) => (
            <text
              key={idx}
              x={l.cx}
              fontSize={l.fontSize}
              fill="#FFFFFF"
              fillOpacity="0.92"
              mask={resolvedStrokes.length ? `url(#letterMask-${idx})` : undefined}
              {...textProps}
            >
              {l.char}
            </text>
          ))}
        </g>

        {/* Phase 04 final approved white → pink → magenta PORTFOLIO typography */}
        <g ref={colorFillGroupRef} opacity="0">
          {LETTERS.map((l, idx) => (
            <text
              key={idx}
              x={l.cx}
              fontSize={l.fontSize}
              fill="url(#portfolioFillGrad)"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeOpacity="0.45"
              mask={resolvedStrokes.length ? `url(#letterMask-${idx})` : undefined}
              {...textProps}
            >
              {l.char}
            </text>
          ))}
        </g>

        {/* Single cinematic light sweep across completed PORTFOLIO letters */}
        <g clipPath="url(#portfolioFullClip)">
          <rect
            ref={lightSweepRectRef}
            x="-320"
            y="60"
            width="230"
            height="540"
            transform="skewX(-18)"
            fill="url(#portfolioSweepGrad)"
            opacity="0"
          />
        </g>

        {/* Real-time thin bright white slightly textured pencil strokes */}
        <g ref={pencilLayerRef} opacity="0" filter="url(#pencilTexture)">
          {resolvedStrokes.map((s, idx) => (
            <path
              key={`pencil-${s.key}`}
              ref={(el) => {
                pencilPathRefs.current[idx] = el;
              }}
              d={s.d}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </g>

        {/* Glowing spark tip following active SVG pencil path */}
        <g ref={pencilTipGroupRef} opacity="0">
          <circle r="24" fill="url(#pencilTipGlow)" />
          <circle r="5.5" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
});

PortfolioSvgText.displayName = 'PortfolioSvgText';

export default PortfolioSvgText;
