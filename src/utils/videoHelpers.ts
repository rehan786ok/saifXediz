import { siteConfig } from '../data/portfolioData';

export function getEmbedUrl(url: string, type: 'youtube' | 'vimeo'): string | null {
  if (!url) return null;

  if (type === 'youtube') {
    const trimmed = url.trim();
    if (trimmed.includes('youtube.com/embed/')) {
      return `${trimmed}${trimmed.includes('?') ? '&' : '?'}autoplay=1&rel=0`;
    }
    const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
    if (watchMatch?.[1]) {
      return `https://www.youtube.com/embed/${watchMatch[1]}?autoplay=1&rel=0`;
    }
    const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
    if (shortMatch?.[1]) {
      return `https://www.youtube.com/embed/${shortMatch[1]}?autoplay=1&rel=0`;
    }
    const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{6,})/);
    if (shortsMatch?.[1]) {
      return `https://www.youtube.com/embed/${shortsMatch[1]}?autoplay=1&rel=0`;
    }
    return null;
  }

  if (type === 'vimeo') {
    const trimmed = url.trim();
    if (trimmed.includes('player.vimeo.com/video/')) {
      return `${trimmed}${trimmed.includes('?') ? '&' : '?'}autoplay=1`;
    }
    const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch?.[1]) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
    }
    return null;
  }

  return null;
}

export function buildWhatsAppUrl(name: string, message: string): string {
  const cleanName = name.trim();
  const cleanMessage = message.trim();

  const composed = `Hello ${siteConfig.brandName}!

My name is ${cleanName}.

I am interested in your video editing services.

Project Details:
${cleanMessage}

Please let me know your availability and pricing.`;

  return `${siteConfig.whatsappBaseUrl}?text=${encodeURIComponent(composed)}`;
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
