import type { SiteConfig } from '../config/portfolioConfig';

const STORAGE_KEY = 'saif_xeditz_portfolio_config_v1';

export function buildWhatsAppUrl(digits: string, message?: string): string {
  const cleanDigits = digits.replace(/[^\d]/g, '') || '919136146818';
  if (!message) {
    return `https://wa.me/${cleanDigits}`;
  }
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(email: string, subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${email}${query ? `?${query}` : ''}`;
}

export type ParsedVideoSource =
  | { type: 'youtube'; embedUrl: string }
  | { type: 'vimeo'; embedUrl: string }
  | { type: 'mp4'; src: string }
  | { type: 'demo' };

export function parseVideoUrl(rawUrl: string): ParsedVideoSource {
  const url = (rawUrl || '').trim();
  if (!url) return { type: 'demo' };

  // YouTube patterns
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch) {
    return {
      type: 'youtube',
      embedUrl: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0&modestbranding=1`,
    };
  }

  // Vimeo patterns
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return {
      type: 'vimeo',
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&title=0&byline=0&portrait=0`,
    };
  }

  // Direct video file or blob/data video URL
  if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url) || url.startsWith('blob:') || url.startsWith('data:video')) {
    return { type: 'mp4', src: url };
  }

  return { type: 'mp4', src: url };
}

export function formatTimecode(seconds: number, fps = 24): string {
  const clamped = Math.max(0, seconds);
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = Math.floor(clamped % 60);
  const frames = Math.floor((clamped % 1) * fps);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
}

export function formatShortDuration(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function loadSavedConfig(fallback: SiteConfig): SiteConfig {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    return {
      ...fallback,
      ...parsed,
      socials: {
        ...fallback.socials,
        ...(parsed.socials || {}),
      },
      projects: Array.isArray(parsed.projects) && parsed.projects.length > 0 ? parsed.projects : fallback.projects,
      softwareSkills:
        Array.isArray(parsed.softwareSkills) && parsed.softwareSkills.length > 0
          ? parsed.softwareSkills
          : fallback.softwareSkills,
      stats: Array.isArray(parsed.stats) && parsed.stats.length > 0 ? parsed.stats : fallback.stats,
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : fallback.testimonials,
    };
  } catch {
    return fallback;
  }
}

export function saveConfig(config: SiteConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearSavedConfig(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors cleanly
  }
}
