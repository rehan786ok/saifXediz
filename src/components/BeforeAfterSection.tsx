import { useCallback, useEffect, useRef, useState } from 'react';
import { MoveHorizontal, Pause, Play } from 'lucide-react';
import { formatTimecode } from '../utils/media';

interface ComparisonPreset {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  image: string;
  tags: string;
}

const PRESETS: ComparisonPreset[] = [
  {
    id: 'night-grade',
    label: 'Cinematic Film Grade',
    title: 'NOCTURNE · 2.39:1',
    subtitle: 'LOG to Theatrical Teal & Amber Finish',
    image: '/src/assets/images/portfolio_cinematic_film_1798806826704.jpg',
    tags: 'Color Grading · Anamorphic Framing · Kinetic Lower-Third',
  },
  {
    id: 'commercial-spot',
    label: 'Luxury Commercial',
    title: 'CHRONOGRAPH SPOT',
    subtitle: 'Flat Studio Capture to Contrast Commercial Master',
    image: '/src/assets/images/portfolio_commercial_brand_1798806827338.jpg',
    tags: 'Micro-Contrast · Specular Polish · Editorial Motion',
  },
];

export function BeforeAfterSection() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [timeSeconds, setTimeSeconds] = useState(8.4);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const preset = PRESETS[presetIdx];

  useEffect(() => {
    if (!playing) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setTimeSeconds((t) => (t >= 30 ? 0 : t + 1 / 24));
    }, 1000 / 12);
    return () => window.clearInterval(id);
  }, [playing]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(4, Math.min(96, pct)));
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => updateFromClientX(e.clientX);
    const onUp = () => setDragging(false);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [dragging, updateFromClientX]);

  // Subtle synchronized motion zoom representing live clip playback
  const scale = playing ? 1.02 + Math.sin(timeSeconds * 0.45) * 0.025 : 1.01;

  return (
    <section
      id="comparison"
      className="relative border-b border-[#272727] bg-[#101010] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono-tech text-xs tracking-[0.18em] text-[#B6FF00]">
              BEFORE &amp; AFTER
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              SEE THE DIFFERENCE.
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#A1A1AA]">
              From raw footage to a polished visual experience. Discover what professional
              editing can do.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPresetIdx(idx)}
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  presetIdx === idx
                    ? 'bg-[#B6FF00] text-[#050505] font-semibold'
                    : 'border border-[#272727] bg-[#050505] text-[#A1A1AA] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Synchronized Interactive Slider Frame */}
        <div
          ref={frameRef}
          data-cursor="DRAG"
          onPointerDown={(e) => {
            setDragging(true);
            updateFromClientX(e.clientX);
          }}
          className="relative mt-10 aspect-video w-full select-none overflow-hidden border border-[#272727] bg-[#050505] touch-none"
        >
          {/* RIGHT / FULL LAYER: Final Edited Video */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={preset.image}
              alt={`${preset.label} final color graded and edited frame`}
              referrerPolicy="no-referrer"
              style={{ transform: `scale(${scale})` }}
              className="h-full w-full object-cover transition-transform duration-150 ease-linear brightness-105 contrast-[1.12] saturate-[1.18]"
            />
            {/* Cinematic anamorphic bars & crisp motion lower-third (Final Edit side) */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[8%] bg-[#050505]/95"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[8%] bg-[#050505]/95"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 film-grain opacity-60"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute bottom-[12%] right-6 text-right sm:right-10">
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#B6FF00]">
                FINAL GRADE · VFX
              </p>
              <p className="mt-1 font-display text-lg sm:text-2xl font-extrabold tracking-tight text-white drop-shadow">
                {preset.title}
              </p>
            </div>
          </div>

          {/* LEFT / CLIPPED LAYER: Raw Flat LOG Footage */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <img
              src={preset.image}
              alt={`${preset.label} ungraded raw flat log footage`}
              referrerPolicy="no-referrer"
              style={{ transform: `scale(${scale})` }}
              className="h-full w-full object-cover transition-transform duration-150 ease-linear saturate-[0.22] contrast-[0.76] brightness-[1.08] sepia-[0.06]"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#6b7280]/12" aria-hidden="true" />
            <div className="pointer-events-none absolute bottom-[12%] left-6 sm:left-10">
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-white/80">
                RAW FOOTAGE · FLAT LOG
              </p>
              <p className="mt-1 font-display text-lg sm:text-2xl font-semibold tracking-tight text-white/75">
                UNGRADED SOURCE
              </p>
            </div>
          </div>

          {/* Top Left / Right Corner Labels */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono-tech tracking-[0.14em] z-10">
            <span className="bg-[#050505]/80 px-2.5 py-1 text-white/90">RAW FOOTAGE</span>
            <span className="bg-[#B6FF00] px-2.5 py-1 font-semibold text-[#050505]">
              FINAL EDIT
            </span>
          </div>

          {/* Vertical Divider Line & Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#B6FF00]"
            style={{ left: `${split}%`, transform: 'translateX(-50%)' }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#050505] bg-[#B6FF00] text-[#050505] shadow-lg">
              <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>

          {/* Accessible Keyboard Range Control */}
          <input
            type="range"
            min={4}
            max={96}
            value={Math.round(split)}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label="Compare raw footage and final edited video"
            className="sr-only"
          />
        </div>

        {/* Synchronized Playback Control Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border border-[#272727] bg-[#050505] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause synchronized playback' : 'Play synchronized playback'}
              className="inline-flex h-9 w-9 items-center justify-center bg-[#B6FF00] text-[#050505] hover:bg-[#c8ff3d]"
            >
              {playing ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current translate-x-0.5" />
              )}
            </button>
            <span className="font-mono-tech text-xs text-white/90 tabular-nums">
              {formatTimecode(timeSeconds)}
            </span>
            <span className="hidden sm:inline text-xs text-[#A1A1AA]">
              · Synchronized Preview
            </span>
          </div>

          <p className="font-mono-tech text-[11px] text-[#A1A1AA]">{preset.tags}</p>
        </div>
      </div>
    </section>
  );
}
