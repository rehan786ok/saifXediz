import { ArrowUp, SlidersHorizontal } from 'lucide-react';
import type { SiteConfig } from '../config/portfolioConfig';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/media';

interface FooterProps {
  config: SiteConfig;
  onNavigate: (sectionId: string) => void;
  onOpenPrivacy: () => void;
  onOpenOwnerStudio: () => void;
}

export function Footer({
  config,
  onNavigate,
  onOpenPrivacy,
  onOpenOwnerStudio,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const socialEntries = [
    { label: 'Instagram', url: config.socials.instagram.trim() },
    { label: 'YouTube', url: config.socials.youtube.trim() },
    { label: 'Behance', url: config.socials.behance.trim() },
  ].filter((entry) => entry.url.length > 0);

  return (
    <footer className="bg-[#050505] pt-20 pb-10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Footer Links Grid */}
        <div className="grid gap-12 border-b border-[#272727] pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono-tech text-xs tracking-[0.18em] text-[#B6FF00]">
              {config.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              Independent video editor and motion graphics designer crafting high-impact
              content for creators, brands, and modern businesses worldwide.
            </p>

            <div className="mt-6 space-y-2 text-sm">
              <a
                href={buildWhatsAppUrl(config.whatsappDigits)}
                target="_blank"
                rel="noopener noreferrer"
                className="block font-medium text-white transition-colors hover:text-[#B6FF00]"
              >
                WhatsApp: {config.whatsappNumberDisplay}
              </a>
              <a
                href={buildMailtoUrl(config.email)}
                className="block break-all font-mono-tech text-xs text-[#A1A1AA] transition-colors hover:text-[#B6FF00]"
              >
                {config.email}
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono-tech text-[11px] tracking-[0.16em] text-[#A1A1AA]">
              NAVIGATION
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {['home', 'about', 'services', 'portfolio', 'process', 'contact'].map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(id);
                    }}
                    className="capitalize text-white/80 transition-colors hover:text-[#B6FF00]"
                  >
                    {id}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-[11px] tracking-[0.16em] text-[#A1A1AA]">
              SERVICES
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {config.services.map((service) => (
                <li key={service.id}>
                  <a
                    href={buildWhatsAppUrl(config.whatsappDigits, service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 transition-colors hover:text-[#B6FF00]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between md:col-span-2 md:items-end">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex w-fit items-center gap-2 border border-[#272727] bg-[#101010] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {socialEntries.length > 0 && (
              <div className="mt-8 md:mt-0 md:text-right">
                <h3 className="font-mono-tech text-[11px] tracking-[0.16em] text-[#A1A1AA]">
                  SOCIAL
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {socialEntries.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/85 transition-colors hover:text-[#B6FF00]"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Oversized Brand Typography */}
        <div className="overflow-hidden border-b border-[#272727] py-10 md:py-14">
          <p className="font-display text-[clamp(3rem,13vw,11.5rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-white select-none">
            Saif_<span className="text-[#B6FF00]">X</span>editz
          </p>
        </div>

        {/* Bottom Copyright & Utility Bar */}
        <div className="flex flex-col gap-4 pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Saif_Xeditz. All Rights Reserved.</p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={onOpenOwnerStudio}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#B6FF00]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Studio Settings</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
