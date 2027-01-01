import { useEffect, useRef } from 'react';
import type { CanvasTheme } from '../config/portfolioConfig';

interface CanvasMotionPreviewProps {
  theme: CanvasTheme;
  active?: boolean;
  className?: string;
  timeSeconds?: number;
  speed?: number;
  label?: string;
  showreelMode?: boolean;
  /** Light gallery mode blends into white/lavender cards; dark mode suits fullscreen cinema modals. */
  variant?: 'light' | 'dark';
}

export function CanvasMotionPreview({
  theme,
  active = true,
  className = '',
  timeSeconds,
  speed = 1,
  label,
  showreelMode = false,
  variant = 'light',
}: CanvasMotionPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const internalTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(160, Math.round(rect.width * dpr));
      const h = Math.max(100, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const isLight = variant === 'light';

    const drawFrame = (t: number) => {
      const w = canvas.width;
      const h = canvas.height;
      const minDim = Math.min(w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;

      // Clean white-lavender or deep royal-obsidian backdrop
      const bg = ctx.createLinearGradient(0, 0, w, h);
      if (isLight) {
        bg.addColorStop(0, '#FFFFFF');
        bg.addColorStop(0.55, '#F5F0FF');
        bg.addColorStop(1, '#ECE4FF');
      } else {
        bg.addColorStop(0, '#110B22');
        bg.addColorStop(0.6, '#1B1138');
        bg.addColorStop(1, '#0C0818');
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      if (showreelMode) {
        drawSubtleGrid(ctx, w, h, t, isLight);
        const sceneIdx = Math.floor(t / 4.2) % 3;
        if (sceneIdx === 0) {
          drawPrismScene(ctx, w, h, cx, cy, minDim, t, isLight);
        } else if (sceneIdx === 1) {
          drawWaveformScene(ctx, w, h, cy, t, isLight);
        } else {
          drawVelocityScene(ctx, w, h, cx, cy, minDim, t, isLight);
        }
        drawTimelineTicks(ctx, w, h, t, isLight);
        return;
      }

      switch (theme) {
        case 'motion-prism':
          drawSubtleGrid(ctx, w, h, t, isLight);
          drawPrismScene(ctx, w, h, cx, cy, minDim, t, isLight);
          break;
        case 'gaming-pulse':
          drawVelocityScene(ctx, w, h, cx, cy, minDim, t, isLight);
          break;
        case 'business-grid':
          drawArchitecturalGrid(ctx, w, h, cx, cy, t, isLight);
          break;
        case 'kinetic-type':
          drawKineticTypeScene(ctx, w, h, cx, cy, minDim, t, label || 'MOTION', isLight);
          break;
        case 'reels-vertical':
          drawReelsVerticalScene(ctx, w, h, cx, cy, minDim, t, isLight);
          break;
        case 'infographic-flow':
          drawInfographicScene(ctx, w, h, cy, minDim, t, isLight);
          break;
        case 'youtube-doc':
          drawDocumentaryScene(ctx, w, h, cx, cy, minDim, t, isLight);
          break;
        case 'cinematic-bars':
        default:
          drawWaveformScene(ctx, w, h, cy, t, isLight);
          break;
      }

      drawTimelineTicks(ctx, w, h, t, isLight);
    };

    const renderLoop = (ts: number) => {
      if (timeSeconds !== undefined) {
        drawFrame(timeSeconds);
        return;
      }
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dt = Math.min(0.05, (ts - lastTsRef.current) / 1000);
      lastTsRef.current = ts;
      internalTimeRef.current += dt * speed;
      drawFrame(internalTimeRef.current);

      if (active && !prefersReduced) {
        rafRef.current = requestAnimationFrame(renderLoop);
      }
    };

    if (timeSeconds !== undefined) {
      drawFrame(timeSeconds);
    } else if (active && !prefersReduced) {
      rafRef.current = requestAnimationFrame(renderLoop);
    } else {
      drawFrame(1.4);
    }

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [theme, active, timeSeconds, speed, label, showreelMode, variant]);

  return (
    <canvas
      ref={canvasRef}
      className={`block w-full h-full ${className}`}
      aria-hidden="true"
    />
  );
}

function drawSubtleGrid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  isLight: boolean
) {
  const step = Math.max(48, Math.round(Math.min(w, h) / 7));
  const offsetX = (t * 14) % step;
  ctx.strokeStyle = isLight ? 'rgba(124,58,237,0.09)' : 'rgba(196,181,253,0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = -step + offsetX; x < w + step; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y < h; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
}

function drawPrismScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cx: number,
  cy: number,
  minDim: number,
  t: number,
  isLight: boolean
) {
  const grad = ctx.createRadialGradient(cx, cy, minDim * 0.04, cx, cy, minDim * 0.72);
  if (isLight) {
    grad.addColorStop(0, 'rgba(124,58,237,0.22)');
    grad.addColorStop(0.5, 'rgba(168,85,247,0.08)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
  } else {
    grad.addColorStop(0, 'rgba(168,85,247,0.34)');
    grad.addColorStop(0.5, 'rgba(124,58,237,0.12)');
    grad.addColorStop(1, 'rgba(17,11,34,0)');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 4; i++) {
    ctx.save();
    const angle = t * (0.28 + i * 0.07) + (i * Math.PI) / 4;
    ctx.rotate(angle);
    const size = minDim * (0.22 + i * 0.095) * (1 + Math.sin(t * 1.4 + i) * 0.035);
    ctx.strokeStyle =
      i === 1
        ? isLight
          ? 'rgba(109,40,217,0.88)'
          : 'rgba(196,181,253,0.92)'
        : isLight
        ? `rgba(124,58,237,${0.32 - i * 0.05})`
        : `rgba(168,85,247,${0.4 - i * 0.06})`;
    ctx.lineWidth = i === 1 ? Math.max(1.8, minDim * 0.006) : 1.1;
    ctx.strokeRect(-size / 2, -size / 2, size, size);
    ctx.restore();
  }

  // Luminous violet refraction beam
  ctx.rotate(Math.sin(t * 0.5) * 0.16 - 0.16);
  const beamGrad = ctx.createLinearGradient(-w * 0.6, 0, w * 0.6, 0);
  beamGrad.addColorStop(0, 'rgba(124,58,237,0)');
  beamGrad.addColorStop(0.5, isLight ? 'rgba(124,58,237,0.75)' : 'rgba(216,180,254,0.85)');
  beamGrad.addColorStop(1, 'rgba(168,85,247,0)');
  ctx.strokeStyle = beamGrad;
  ctx.lineWidth = Math.max(2, minDim * 0.006);
  ctx.beginPath();
  ctx.moveTo(-w * 0.6, 0);
  ctx.lineTo(w * 0.6, 0);
  ctx.stroke();
  ctx.restore();
}

function drawVelocityScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cx: number,
  cy: number,
  minDim: number,
  t: number,
  isLight: boolean
) {
  const count = 16;
  for (let i = 0; i < count; i++) {
    const progress = (t * (1.1 + (i % 5) * 0.22) + i * 0.19) % 1;
    const y = (h / count) * i + Math.sin(t * 2 + i) * 6;
    const xStart = -w * 0.25 + progress * (w * 1.5);
    const lineLen = w * (0.09 + (i % 3) * 0.08);
    ctx.strokeStyle =
      i % 3 === 0
        ? isLight
          ? 'rgba(109,40,217,0.68)'
          : 'rgba(196,181,253,0.78)'
        : isLight
        ? 'rgba(168,85,247,0.18)'
        : 'rgba(168,85,247,0.25)';
    ctx.lineWidth = i % 3 === 0 ? 2.2 : 1.1;
    ctx.beginPath();
    ctx.moveTo(xStart, y);
    ctx.lineTo(xStart + lineLen, y);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(cx, cy);
  const pulse = 1 + Math.pow(Math.abs(Math.sin(t * 2.8)), 5) * 0.2;
  const r = minDim * 0.21 * pulse;
  ctx.strokeStyle = isLight ? '#7C3AED' : '#C4B5FD';
  ctx.lineWidth = Math.max(1.8, minDim * 0.005);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  const innerR = r * 0.56;
  ctx.strokeStyle = isLight ? 'rgba(91,33,182,0.32)' : 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.moveTo(-r * 1.35, 0);
  ctx.lineTo(-innerR, 0);
  ctx.moveTo(innerR, 0);
  ctx.lineTo(r * 1.35, 0);
  ctx.moveTo(0, -r * 1.35);
  ctx.lineTo(0, -innerR);
  ctx.moveTo(0, innerR);
  ctx.lineTo(0, r * 1.35);
  ctx.stroke();
  ctx.restore();
}

function drawArchitecturalGrid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cx: number,
  cy: number,
  t: number,
  isLight: boolean
) {
  drawSubtleGrid(ctx, w, h, t * 0.45, isLight);
  const minDim = Math.min(w, h);
  const scanX = ((Math.sin(t * 0.7) + 1) * 0.5) * w;

  const grad = ctx.createLinearGradient(scanX - w * 0.14, 0, scanX + w * 0.14, 0);
  grad.addColorStop(0, 'rgba(124,58,237,0)');
  grad.addColorStop(0.5, isLight ? 'rgba(124,58,237,0.14)' : 'rgba(196,181,253,0.16)');
  grad.addColorStop(1, 'rgba(124,58,237,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const barCount = 5;
  for (let i = 0; i < barCount; i++) {
    const bw = minDim * (0.28 + i * 0.11);
    const bh = Math.max(3, minDim * 0.01);
    const bx = cx - bw / 2 + Math.sin(t * 0.8 + i * 0.7) * (w * 0.04);
    const by = cy - minDim * 0.22 + i * (minDim * 0.11);
    ctx.fillStyle =
      i === 2
        ? isLight
          ? '#7C3AED'
          : '#C4B5FD'
        : isLight
        ? 'rgba(109,40,217,0.22)'
        : 'rgba(255,255,255,0.25)';
    ctx.fillRect(bx, by, bw * (0.45 + 0.55 * Math.abs(Math.sin(t * 0.9 + i))), bh);
  }
}

function drawKineticTypeScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cx: number,
  cy: number,
  minDim: number,
  t: number,
  label: string,
  isLight: boolean
) {
  const words = ['FRAME', 'RHYTHM', 'MOTION', 'IMPACT'];
  const activeWord = words[Math.floor(t / 1.4) % words.length] || label.toUpperCase();
  const phase = (t % 1.4) / 1.4;
  const slide = Math.sin(phase * Math.PI);

  ctx.strokeStyle = isLight ? 'rgba(124,58,237,0.12)' : 'rgba(196,181,253,0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(w * 0.1, cy);
  ctx.lineTo(w * 0.9, cy);
  ctx.moveTo(cx, h * 0.14);
  ctx.lineTo(cx, h * 0.86);
  ctx.stroke();

  const fontSize = Math.round(minDim * 0.21);
  ctx.font = `800 ${fontSize}px Syne, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.strokeStyle = isLight ? 'rgba(109,40,217,0.24)' : 'rgba(216,180,254,0.25)';
  ctx.lineWidth = 1.4;
  ctx.strokeText(activeWord, cx + Math.cos(t * 2) * 16, cy - fontSize * 0.95);
  ctx.strokeText(activeWord, cx - Math.cos(t * 2) * 16, cy + fontSize * 0.95);

  ctx.fillStyle =
    phase > 0.68
      ? isLight
        ? '#7C3AED'
        : '#C4B5FD'
      : isLight
      ? '#110E1B'
      : '#FFFFFF';
  ctx.fillText(activeWord, cx + (1 - slide) * 10, cy);
}

function drawReelsVerticalScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cx: number,
  cy: number,
  minDim: number,
  t: number,
  isLight: boolean
) {
  const sliceCount = 6;
  const sliceW = w / sliceCount;
  for (let i = 0; i < sliceCount; i++) {
    const wave = Math.sin(t * 1.9 + i * 0.9) * (h * 0.12);
    const barH = h * (0.28 + Math.abs(Math.sin(t * 1.3 + i)) * 0.32);
    ctx.fillStyle =
      i % 2 === 0
        ? isLight
          ? 'rgba(124,58,237,0.14)'
          : 'rgba(168,85,247,0.16)'
        : isLight
        ? 'rgba(168,85,247,0.06)'
        : 'rgba(255,255,255,0.06)';
    ctx.fillRect(i * sliceW + 4, cy - barH / 2 + wave * 0.35, sliceW - 8, barH);
  }

  const fw = w * 0.68;
  const fh = h * 0.54;
  ctx.strokeStyle = isLight ? '#7C3AED' : '#C4B5FD';
  ctx.lineWidth = Math.max(1.8, minDim * 0.005);
  ctx.strokeRect(cx - fw / 2, cy - fh / 2, fw, fh);

  const fontSize = Math.round(minDim * 0.14);
  ctx.font = `700 ${fontSize}px Syne, sans-serif`;
  ctx.fillStyle = isLight ? '#110E1B' : '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('9:16', cx, cy - fontSize * 0.45);
  ctx.fillStyle = isLight ? '#7C3AED' : '#C4B5FD';
  ctx.font = `600 ${Math.round(fontSize * 0.42)}px "IBM Plex Mono", monospace`;
  ctx.fillText('CUT · SYNC · HOOK', cx, cy + fontSize * 0.42);
}

function drawInfographicScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cy: number,
  minDim: number,
  t: number,
  isLight: boolean
) {
  drawSubtleGrid(ctx, w, h, t * 0.3, isLight);

  for (let layer = 0; layer < 2; layer++) {
    ctx.beginPath();
    const pts = 36;
    for (let i = 0; i <= pts; i++) {
      const px = (i / pts) * w;
      const py =
        cy +
        Math.sin(i * 0.28 + t * (1.2 + layer * 0.4) + layer * 1.4) * (h * 0.16) +
        Math.cos(i * 0.12 - t * 0.8) * (h * 0.06);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle =
      layer === 0
        ? isLight
          ? '#7C3AED'
          : '#C4B5FD'
        : isLight
        ? 'rgba(17,14,27,0.2)'
        : 'rgba(255,255,255,0.28)';
    ctx.lineWidth = layer === 0 ? Math.max(2.2, minDim * 0.007) : 1.3;
    ctx.stroke();

    for (let n = 6; n < pts; n += 9) {
      const px = (n / pts) * w;
      const py =
        cy +
        Math.sin(n * 0.28 + t * (1.2 + layer * 0.4) + layer * 1.4) * (h * 0.16) +
        Math.cos(n * 0.12 - t * 0.8) * (h * 0.06);
      ctx.fillStyle =
        layer === 0
          ? isLight
            ? '#7C3AED'
            : '#C4B5FD'
          : isLight
          ? '#110E1B'
          : '#FFFFFF';
      ctx.beginPath();
      ctx.arc(px, py, Math.max(3.5, minDim * 0.013), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawDocumentaryScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cx: number,
  cy: number,
  minDim: number,
  t: number,
  isLight: boolean
) {
  const grad = ctx.createRadialGradient(cx, cy, minDim * 0.08, cx, cy, w * 0.65);
  grad.addColorStop(0, isLight ? 'rgba(124,58,237,0.12)' : 'rgba(168,85,247,0.18)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const trackCount = 5;
  const trackH = minDim * 0.044;
  const startY = cy - (trackCount * trackH * 1.8) / 2;
  for (let r = 0; r < trackCount; r++) {
    const y = startY + r * trackH * 1.8;
    const clipStart = w * (0.08 + ((r * 0.13 + t * 0.04) % 0.24));
    const clipW = w * (0.3 + ((r * 0.09) % 0.34));
    ctx.fillStyle =
      r === 1
        ? isLight
          ? 'rgba(124,58,237,0.34)'
          : 'rgba(168,85,247,0.45)'
        : isLight
        ? 'rgba(109,40,217,0.1)'
        : 'rgba(255,255,255,0.14)';
    ctx.fillRect(clipStart, y, clipW, trackH);
    ctx.strokeStyle =
      r === 1
        ? isLight
          ? '#7C3AED'
          : '#C4B5FD'
        : isLight
        ? 'rgba(124,58,237,0.22)'
        : 'rgba(255,255,255,0.24)';
    ctx.lineWidth = 1;
    ctx.strokeRect(clipStart, y, clipW, trackH);
  }

  const phX = w * (0.15 + ((t * 0.12) % 0.7));
  ctx.strokeStyle = isLight ? '#5B21B6' : '#C4B5FD';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(phX, h * 0.14);
  ctx.lineTo(phX, h * 0.86);
  ctx.stroke();
}

function drawWaveformScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cy: number,
  t: number,
  isLight: boolean
) {
  const barCount = 44;
  const gap = w / (barCount + 6);
  const startX = gap * 3;
  for (let i = 0; i < barCount; i++) {
    const n = i / barCount;
    const envelope = Math.sin(n * Math.PI);
    const amp =
      (Math.sin(t * 2.8 + i * 0.42) * 0.5 + 0.5) *
      (Math.cos(t * 1.6 - i * 0.18) * 0.35 + 0.65) *
      envelope;
    const barH = Math.max(5, amp * h * 0.46);
    const x = startX + i * gap;
    ctx.fillStyle =
      i % 4 === 0
        ? isLight
          ? '#7C3AED'
          : '#C4B5FD'
        : isLight
        ? 'rgba(124,58,237,0.24)'
        : 'rgba(168,85,247,0.34)';
    ctx.fillRect(x, cy - barH / 2, Math.max(2.5, gap * 0.46), barH);
  }
}

function drawTimelineTicks(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  isLight: boolean
) {
  const tickY = h - 14;
  const spacing = 22;
  const shift = (t * 26) % spacing;
  ctx.strokeStyle = isLight ? 'rgba(109,40,217,0.18)' : 'rgba(196,181,253,0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = -shift; x < w; x += spacing) {
    const isMajor = Math.round((x + shift) / spacing) % 4 === 0;
    ctx.moveTo(x, tickY);
    ctx.lineTo(x, isMajor ? tickY - 8 : tickY - 4);
  }
  ctx.stroke();
}
