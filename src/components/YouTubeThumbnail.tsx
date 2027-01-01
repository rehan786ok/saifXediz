import { useState, useEffect } from 'react';

interface YouTubeThumbnailProps {
  videoId: string;
  alt: string;
  eager?: boolean;
  className?: string;
}

const THUMB_CANDIDATES = ['maxresdefault', 'hqdefault', 'mqdefault'] as const;

/**
 * Displays the original uploaded YouTube thumbnail with automatic resolution fallback.
 * Also detects YouTube's grey 120×90 placeholder response for unavailable maxres images.
 */
export default function YouTubeThumbnail({
  videoId,
  alt,
  eager = false,
  className = '',
}: YouTubeThumbnailProps) {
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setAttempt(0);
  }, [videoId]);

  const quality = THUMB_CANDIDATES[Math.min(attempt, THUMB_CANDIDATES.length - 1)];
  const src = `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;

  const advance = () => {
    setAttempt((prev) => (prev < THUMB_CANDIDATES.length - 1 ? prev + 1 : prev));
  };

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={advance}
      onLoad={(e) => {
        const img = e.currentTarget;
        // YouTube serves a 120×90 grey placeholder when maxresdefault is missing
        if (attempt === 0 && img.naturalWidth > 0 && img.naturalWidth <= 120) {
          advance();
        }
      }}
      className={`block h-full w-full object-cover ${className}`}
    />
  );
}
