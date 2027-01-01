import { useEffect, useRef } from 'react';
import type { CanvasTheme } from '../config/portfolioConfig';

interface CanvasMotionPreviewProps {
  theme: CanvasTheme;
  active?: boolean;
  className?: string;
  /** Controlled playback progress in seconds (when used inside the fullscreen player). */
  timeSeconds?: number;
  speed?: number;
  label?: string;
  showreelMode?: boolean;
}

export function CanvasMotionPreview({
  theme,
  active = true,
  className = '',
  timeSeconds,
  speed = 1,
  label,
  showreelMode = false,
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

    const drawFrame = (t: number) => {
      const w = canvas.width;
      const h = canvas.height;
      const minDim = Math.min(w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;

      // Base obsidian surface
      ctx.fillStyle = '#070708';
      ctx.fillRect(0, 0, w, h);

      if (showreelMode) {
        // Multi-scene ambient showreel sequence (subtle overlay graphics)
        const sceneIdx = Math.floor(t / 4.2) % 3;
        drawSubtleGrid(ctx, w, h, t, 0.055);
        if (sceneIdx === 0) {
          drawPrismScene(ctx, w, h, cx, cy, minDim, t, 0.85);
        } else if (sceneIdx === 1) {
          drawWaveformScene(ctx, w, h, cx, cy, t, 0.85);
        } else {
          drawVelocityScene(ctx, w, h, cx, cy, minDim, t, 0.85);
        }
        drawTimelineTicks(ctx, w, h, t);
        return;
      }

      switch (theme) {
        case 'motion-prism':
          drawSubtleGrid(ctx, w, h, t, 0.06);
          drawPrismScene(ctx, w, h, cx, cy, minDim, t, 1);
          break;
        case 'gaming-pulse':
          drawVelocityScene(ctx, w, h, cx, cy, minDim, t, 1);
          break;
        case 'business-grid':
          drawArchitecturalGrid(ctx, w, h, cx, cy, t);
          break;
        case 'kinetic-type':
          drawKineticTypeScene(ctx, w, h, cx, cy, minDim, t, label || 'MOTION');
          break;
        case 'reels-vertical':
          drawReelsVerticalScene(ctx, w, h, cx, cy, minDim, t);
          break;
        case 'infographic-flow':
          drawInfographicScene(ctx, w, h, cx, cy, minDim, t);
          break;
        case 'youtube-doc':
          drawDocumentaryScene(ctx, w, h, cx, cy, minDim, t);
          break;
        case 'cinematic-bars':
        default:
          drawWaveformScene(ctx, w, h, cx, cy, t, 1);
          break;
      }

      drawTimelineTicks(ctx, w, h, t);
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
  }, [theme, active, timeSeconds, speed, label, showreelMode]);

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
  alpha: number
) {
  const step = Math.max(48, Math.round(Math.min(w, h) / 7));
  const offsetX = (t * 14) % step;
  ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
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
  intensity: number
) {
  // Subtle volumetric radial glow
  const grad = ctx.createRadialGradient(cx, cy, minDim * 0.04, cx, cy, minDim * 0.72);
  grad.addColorStop(0, `rgba(182,255,0,${0.16 * intensity})`);
  grad.addColorStop(0.45, `rgba(182,255,0,${0.03 * intensity})`);
  grad.addColorStop(1, 'rgba(5,5,5,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Orbiting geometric prism frames
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 4; i++) {
    ctx.save();
    const angle = t * (0.28 + i * 0.07) + (i * Math.PI) / 4;
    ctx.rotate(angle);
    const size = minDim * (0.24 + i * 0.09) * (1 + Math.sin(t * 1.4 + i) * 0.035);
    ctx.strokeStyle =
      i === 1
        ? `rgba(182,255,0,${0.85 * intensity})`
        : `rgba(255,255,255,${(0.24 - i * 0.04) * intensity})`;
    ctx.lineWidth = i === 1 ? Math.max(1.5, minDim * 0.005) : 1;
    ctx.strokeRect(-size / 2, -size / 2, size, size);
    ctx.restore();
  }

  // Refracting razor beam
  ctx.rotate(Math.sin(t * 0.5) * 0.16 - 0.18);
  const beamGrad = ctx.createLinearGradient(-w * 0.6, 0, w * 0.6, 0);
  beamGrad.addColorStop(0, 'rgba(182,255,0,0)');
  beamGrad.addColorStop(0.5, `rgba(182,255,0,${0.7 * intensity})`);
  beamGrad.addColorStop(1, 'rgba(255,255,255,0)');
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
  intensity: number
) {
  // Dramatic diagonal speed lines
  const count = 18;
  for (let i = 0; i < count; i++) {
    const progress = ((t * (1.2 + (i % 5) * 0.25) + i * 0.17) % 1);
    const y = (h / count) * i + Math.sin(t * 2 + i) * 8;
    const xStart = -w * 0.25 + progress * (w * 1.5);
    const lineLen = w * (0.08 + (i % 3) * 0.08);
    ctx.strokeStyle =
      i % 4 === 0
        ? `rgba(182,255,0,${0.65 * intensity})`
        : `rgba(255,255,255,${0.12 * intensity})`;
    ctx.lineWidth = i % 4 === 0 ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(xStart, y);
    ctx.lineTo(xStart + lineLen, y);
    ctx.stroke();
  }

  // Impact reticle crosshair
  ctx.save();
  ctx.translate(cx, cy);
  const pulse = 1 + Math.pow(Math.abs(Math.sin(t * 3.1)), 6) * 0.22;
  const r = minDim * 0.21 * pulse;
  ctx.strokeStyle = `rgba(182,255,0,${0.8 * intensity})`;
  ctx.lineWidth = Math.max(1.5, minDim * 0.004);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  const innerR = r * 0.58;
  ctx.strokeStyle = `rgba(255,255,255,${0.28 * intensity})`;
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
  t: number
) {
  drawSubtleGrid(ctx, w, h, t * 0.5, 0.07);
  const minDim = Math.min(w, h);
  const scanX = ((Math.sin(t * 0.7) + 1) * 0.5) * w;

  const grad = ctx.createLinearGradient(scanX - w * 0.12, 0, scanX + w * 0.12, 0);
  grad.addColorStop(0, 'rgba(182,255,0,0)');
  grad.addColorStop(0.5, 'rgba(182,255,0,0.09)');
  grad.addColorStop(1, 'rgba(182,255,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Elegant golden-ratio bars
  const barCount = 5;
  for (let i = 0; i < barCount; i++) {
    const bw = minDim * (0.28 + i * 0.11);
    const bh = Math.max(2, minDim * 0.008);
    const bx = cx - bw / 2 + Math.sin(t * 0.8 + i * 0.7) * (w * 0.04);
    const by = cy - minDim * 0.22 + i * (minDim * 0.11);
    ctx.fillStyle = i === 2 ? '#B6FF00' : 'rgba(255,255,255,0.22)';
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
  label: string
) {
  const words = ['FRAME', 'RHYTHM', 'MOTION', 'IMPACT'];
  const activeWord = words[Math.floor(t / 1.4) % words.length] || label.toUpperCase();
  const phase = (t % 1.4) / 1.4;
  const slide = Math.sin(phase * Math.PI);

  // Subtle architectural grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(w * 0.1, cy);
  ctx.lineTo(w * 0.9, cy);
  ctx.moveTo(cx, h * 0.14);
  ctx.lineTo(cx, h * 0.86);
  ctx.stroke();

  // Horizontal kinetic mask bars
  const fontSize = Math.round(minDim * 0.22);
  ctx.font = `800 ${fontSize}px Syne, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Outlined echo above & below
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1.25;
  ctx.strokeText(activeWord, cx + Math.cos(t * 2) * 18, cy - fontSize * 0.95);
  ctx.strokeText(activeWord, cx - Math.cos(t * 2) * 18, cy + fontSize * 0.95);

  // Main sharp lime-highlighted word
  ctx.fillStyle = phase > 0.72 ? '#B6FF00' : '#FFFFFF';
  ctx.fillText(activeWord, cx + (1 - slide) * 12, cy);
}

function drawReelsVerticalScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cx: number,
  cy: number,
  minDim: number,
  t: number
) {
  // Dramatic vertical gradient backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, '#0B0E05');
  bgGrad.addColorStop(0.55, '#070708');
  bgGrad.addColorStop(1, '#121214');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Layered vertical reel slices sliding smoothly
  const sliceCount = 6;
  const sliceW = w / sliceCount;
  for (let i = 0; i < sliceCount; i++) {
    const wave = Math.sin(t * 1.9 + i * 0.9) * (h * 0.16);
    const barH = h * (0.28 + Math.abs(Math.sin(t * 1.3 + i)) * 0.34);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(182,255,0,0.08)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(i * sliceW + 4, cy - barH / 2 + wave * 0.35, sliceW - 8, barH);
  }

  // Crisp center typography frame
  const fw = w * 0.68;
  const fh = h * 0.56;
  ctx.strokeStyle = 'rgba(182,255,0,0.75)';
  ctx.lineWidth = Math.max(1.5, minDim * 0.004);
  ctx.strokeRect(cx - fw / 2, cy - fh / 2, fw, fh);

  const fontSize = Math.round(minDim * 0.14);
  ctx.font = `700 ${fontSize}px Syne, sans-serif`;
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('9:16', cx, cy - fontSize * 0.48);
  ctx.fillStyle = '#B6FF00';
  ctx.font = `600 ${Math.round(fontSize * 0.46)}px "IBM Plex Mono", monospace`;
  ctx.fillText('CUT · SYNC · HOOK', cx, cy + fontSize * 0.42);
}

function drawInfographicScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  _cx: number,
  cy: number,
  minDim: number,
  t: number
) {
  drawSubtleGrid(ctx, w, h, t * 0.3, 0.05);

  // Smooth animated spline curves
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
    ctx.strokeStyle = layer === 0 ? '#B6FF00' : 'rgba(255,255,255,0.3)';
    ctx.lineWidth = layer === 0 ? Math.max(2, minDim * 0.006) : 1.25;
    ctx.stroke();

    // Keyframe node dots along curve
    for (let n = 6; n < pts; n += 9) {
      const px = (n / pts) * w;
      const py =
        cy +
        Math.sin(n * 0.28 + t * (1.2 + layer * 0.4) + layer * 1.4) * (h * 0.16) +
        Math.cos(n * 0.12 - t * 0.8) * (h * 0.06);
      ctx.fillStyle = layer === 0 ? '#B6FF00' : '#FFFFFF';
      ctx.beginPath();
      ctx.arc(px, py, Math.max(3, minDim * 0.012), 0, Math.PI * 2);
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
  t: number
) {
  // Warm subtle cinema gradient
  const grad = ctx.createRadialGradient(cx, cy, minDim * 0.08, cx, cy, w * 0.65);
  grad.addColorStop(0, 'rgba(255,255,255,0.08)');
  grad.addColorStop(1, 'rgba(5,5,5,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Anamorphic letterbox bars
  const barH = h * 0.12;
  ctx.fillStyle = '#030303';
  ctx.fillRect(0, 0, w, barH);
  ctx.fillRect(0, h - barH, w, barH);

  // Multi-track timeline graphic in center
  const trackCount = 5;
  const trackH = minDim * 0.04;
  const startY = cy - ((trackCount * trackH * 1.8) / 2);
  for (let r = 0; r < trackCount; r++) {
    const y = startY + r * trackH * 1.8;
    const clipStart = w * (0.1 + ((r * 0.13 + t * 0.04) % 0.25));
    const clipW = w * (0.28 + ((r * 0.09) % 0.35));
    ctx.fillStyle = r === 1 ? 'rgba(182,255,0,0.42)' : 'rgba(255,255,255,0.14)';
    ctx.fillRect(clipStart, y, clipW, trackH);
    ctx.strokeStyle = r === 1 ? '#B6FF00' : 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(clipStart, y, clipW, trackH);
  }

  // Playhead line
  const phX = w * (0.15 + ((t * 0.12) % 0.7));
  ctx.strokeStyle = '#B6FF00';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(phX, barH + 8);
  ctx.lineTo(phX, h - barH - 8);
  ctx.stroke();
}

function drawWaveformScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  _cx: number,
  cy: number,
  t: number,
  intensity: number
) {
  const barCount = 46;
  const gap = w / (barCount + 6);
  const startX = gap * 3;
  for (let i = 0; i < barCount; i++) {
    const n = i / barCount;
    const envelope = Math.sin(n * Math.PI);
    const amp =
      (Math.sin(t * 2.8 + i * 0.42) * 0.5 + 0.5) *
      (Math.cos(t * 1.6 - i * 0.18) * 0.35 + 0.65) *
      envelope;
    const barH = Math.max(4, amp * h * 0.46);
    const x = startX + i * gap;
    ctx.fillStyle =
      i % 5 === 0
        ? `rgba(182,255,0,${0.85 * intensity})`
        : `rgba(255,255,255,${0.26 * intensity})`;
    ctx.fillRect(x, cy - barH / 2, Math.max(2, gap * 0.44), barH);
  }
}

function drawTimelineTicks(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number
) {
  const tickY = h - 14;
  const spacing = 22;
  const shift = (t * 28) % spacing;
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = -shift; x < w; x += spacing) {
    const isMajor = Math.round((x + shift) / spacing) % 4 === 0;
    ctx.moveTo(x, tickY);
    ctx.lineTo(x, isMajor ? tickY - 8 : tickY - 4);
  }
  ctx.stroke();
}
