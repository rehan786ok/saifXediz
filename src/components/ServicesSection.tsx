import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Film,
  Gamepad2,
  Layers,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import type { ServiceItem, SiteConfig } from '../config/portfolioConfig';
import { buildWhatsAppUrl } from '../utils/media';
import { CanvasMotionPreview } from './CanvasMotionPreview';

interface ServicesSectionProps {
  config: SiteConfig;
}

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const props = { className: 'h-5 w-5', 'aria-hidden': true as const };
  switch (iconKey) {
    case 'motion':
      return <Sparkles {...props} />;
    case 'gaming':
      return <Gamepad2 {...props} />;
    case 'business':
      return <Briefcase {...props} />;
    case 'graphics':
      return <Layers {...props} />;
    case 'reels':
      return <Smartphone {...props} />;
    case 'cinematic':
    default:
      return <Film {...props} />;
  }
}

export function ServicesSection({ config }: ServicesSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="relative border-b border-[#272727] bg-[#101010] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-b border-[#272727] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono-tech text-xs tracking-[0.18em] text-[#B6FF00]">
              SERVICES
            </p>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
              WHAT I DO BEST.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Tailored post-production built around retention, clarity, and cinematic polish.
            Select any discipline to start a direct WhatsApp conversation.
          </p>
        </div>

        {/* 6 Interactive Service Panels */}
        <div className="mt-10 grid grid-cols-1 gap-px bg-[#272727] border border-[#272727] md:grid-cols-2 lg:grid-cols-3">
          {config.services.map((service, idx) => {
            const isHovered = hoveredId === service.id;
            const waUrl = buildWhatsAppUrl(config.whatsappDigits, service.whatsappMessage);

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative flex flex-col justify-between bg-[#0a0a0a] p-6 sm:p-8 transition-colors duration-300 hover:bg-[#141414]"
              >
                <div>
                  {/* Animated Preview Strip */}
                  <div className="relative mb-6 h-32 w-full overflow-hidden border border-[#272727] bg-[#050505]">
                    <CanvasMotionPreview
                      theme={service.previewTheme}
                      active={isHovered}
                      label={service.title}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute top-3 left-3 font-mono-tech text-xs text-white/85">
                      {service.number}
                    </span>
                    <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center border border-[#272727] bg-[#050505]/85 text-[#B6FF00] transition-colors group-hover:border-[#B6FF00] group-hover:bg-[#B6FF00] group-hover:text-[#050505]">
                      <ServiceIcon iconKey={service.iconKey} />
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-[#B6FF00]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#272727] pt-5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between text-xs font-semibold tracking-wider text-white transition-colors group-hover:text-[#B6FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
                  >
                    <span>DISCUSS YOUR PROJECT</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
