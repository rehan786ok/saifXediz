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

  const scale = playing ? 1.02 + Math.sin(timeSeconds * 0.45) * 0.025 : 1.01;

  return (
    <section
      id="comparison"
      className="relative border-b border-[#E6E0F5] bg-[#FFFFFF] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono-tech text-xs font-medium tracking-[0.18em] text-[#7C3AED]">
              BEFORE &amp; AFTER
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#110E1B]">
              SEE THE DIFFERENCE.
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#524B68]">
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
                className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  presetIdx === idx
                    ? 'bg-[#7C3AED] text-white font-semibold'
                    : 'border border-[#E6E0F5] bg-[#FAF8FF] text-[#524B68] hover:text-[#110E1B]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Slider Frame */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E6E0F5] bg-white p-2.5 shadow-studio">
          <div
            ref={frameRef}
            data-cursor="DRAG"
            onPointerDown={(e) => {
              setDragging(true);
              updateFromClientX(e.clientX);
            }}
            className="relative aspect-video w-full select-none overflow-hidden rounded-xl bg-[#110B22] touch-none"
          >
            {/* RIGHT / FINAL EDIT */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={preset.image}
                alt={`${preset.label} final color graded and edited frame`}
                referrerPolicy="no-referrer"
                style={{ transform: `scale(${scale})` }}
                className="h-full w-full object-cover transition-transform duration-150 ease-linear brightness-105 contrast-[1.12] saturate-[1.18]"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[8%] bg-[#0e081f]/95" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[8%] bg-[#0e081f]/95" aria-hidden="true" />
              <div className="pointer-events-none absolute bottom-[12%] right-6 text-right sm:right-10">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#DDD6FE]">
                  FINAL GRADE · VFX
                </p>
                <p className="mt-1 font-display text-lg sm:text-2xl font-extrabold tracking-tight text-white drop-shadow">
                  {preset.title}
                </p>
              </div>
            </div>

            {/* LEFT / RAW FOOTAGE */}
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
                <p className="font-mono-tech text-[10px] tracking-[0.2em] text-white/85">
                  RAW FOOTAGE · FLAT LOG
                </p>
                <p className="mt-1 font-display text-lg sm:text-2xl font-semibold tracking-tight text-white/80">
                  UNGRADED SOURCE
                </p>
              </div>
            </div>

            <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono-tech tracking-[0.14em] z-10">
              <span className="rounded bg-[#110B22]/80 px-2.5 py-1 text-white/95">RAW FOOTAGE</span>
              <span className="rounded bg-[#7C3AED] px-2.5 py-1 font-semibold text-white">
                FINAL EDIT
              </span>
            </div>

            <div
              className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#A855F7]"
              style={{ left: `${split}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#7C3AED] text-white shadow-xl">
                <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>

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

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-4 px-2 py-2 sm:px-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause synchronized playback' : 'Play synchronized playback'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#7C3AED] text-white hover:bg-[#6D28D9]"
              >
                {playing ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current translate-x-0.5" />
                )}
              </button>
              <span className="font-mono-tech text-xs font-medium text-[#110E1B] tabular-nums">
                {formatTimecode(timeSeconds)}
              </span>
              <span className="hidden sm:inline text-xs text-[#524B68]">
                · Synchronized Preview
              </span>
            </div>

            <p className="font-mono-tech text-[11px] text-[#524B68]">{preset.tags}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
