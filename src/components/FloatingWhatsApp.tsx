import type { SiteConfig } from '../config/portfolioConfig';
import { buildWhatsAppUrl } from '../utils/media';

interface FloatingWhatsAppProps {
  config: SiteConfig;
}

export function FloatingWhatsApp({ config }: FloatingWhatsAppProps) {
  const url = buildWhatsAppUrl(config.whatsappDigits);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Saif on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center sm:bottom-7 sm:right-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full"
    >
      {/* Hover Tooltip */}
      <span className="pointer-events-none mr-3 hidden whitespace-nowrap border border-[#272727] bg-[#101010]/95 px-3 py-1.5 font-mono-tech text-xs text-white opacity-0 shadow-lg backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 sm:inline-block">
        Chat with Saif
      </span>

      {/* Pulse Ring & Official WhatsApp Icon */}
      <span className="relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center">
        <span
          className="animate-wa-pulse absolute inset-0 rounded-full bg-[#B6FF00]"
          aria-hidden="true"
        />
        <span className="relative flex h-full w-full items-center justify-center rounded-full bg-[#B6FF00] text-[#050505] shadow-xl transition-transform duration-200 group-hover:scale-105">
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 fill-current"
            aria-hidden="true"
          >
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.88 9.88 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.88-9.91 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.2 5.07 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
          </svg>
        </span>
      </span>
    </a>
  );
}
