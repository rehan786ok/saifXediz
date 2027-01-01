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
      className="relative border-b border-[#E6E0F5] bg-[#FFFFFF] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-b border-[#E6E0F5] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono-tech text-xs font-medium tracking-[0.18em] text-[#7C3AED]">
              SERVICES
            </p>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#110E1B]">
              WHAT I DO BEST.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#524B68]">
            Tailored post-production built around retention, clarity, and cinematic polish.
            Select any discipline to start a direct WhatsApp conversation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {config.services.map((service, idx) => {
            const isHovered = hoveredId === service.id;
            const waUrl = buildWhatsAppUrl(config.whatsappDigits, service.whatsappMessage);

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6E0F5] bg-[#FFFFFF] p-6 sm:p-7 shadow-[0_10px_30px_-20px_rgba(91,33,182,0.16)] transition-all duration-300 hover:border-[#7C3AED]/55 shadow-studio-hover"
              >
                <div>
                  <div className="relative mb-6 h-36 w-full overflow-hidden rounded-xl border border-[#E6E0F5] bg-[#FAF8FF]">
                    <CanvasMotionPreview
                      theme={service.previewTheme}
                      active={isHovered}
                      label={service.title}
                      variant="light"
                    />
                    <span className="absolute top-3 left-3 font-mono-tech text-xs font-semibold text-[#5B21B6]">
                      {service.number}
                    </span>
                    <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#7C3AED] shadow-md transition-colors duration-200 group-hover:bg-[#7C3AED] group-hover:text-white">
                      <ServiceIcon iconKey={service.iconKey} />
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#110E1B] transition-colors group-hover:text-[#7C3AED]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#524B68]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#E6E0F5] pt-5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between text-xs font-semibold tracking-wider text-[#110E1B] transition-colors group-hover:text-[#7C3AED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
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
