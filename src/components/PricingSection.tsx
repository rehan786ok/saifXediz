import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import type { SiteConfig } from '../config/portfolioConfig';
import { buildWhatsAppUrl } from '../utils/media';

interface PricingSectionProps {
  config: SiteConfig;
}

export function PricingSection({ config }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="relative border-b border-[#272727] bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-b border-[#272727] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono-tech text-xs tracking-[0.18em] text-[#B6FF00]">
              PROJECT INQUIRY
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              LET&apos;S BUILD YOUR NEXT VIDEO.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Every video requires a different level of editing, motion design, and turnaround.
            Share your project details for a transparent custom quote.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {config.pricingTiers.map((tier, idx) => {
            const waUrl = buildWhatsAppUrl(
              config.whatsappDigits,
              `Hello ${config.brandName}, I would like to get a custom quote for ${tier.whatsappService}.`
            );

            return (
              <motion.article
                key={tier.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`flex flex-col justify-between border p-7 sm:p-8 transition-colors ${
                  tier.featured
                    ? 'border-[#B6FF00] bg-[#141414]'
                    : 'border-[#272727] bg-[#101010] hover:border-white/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono-tech">
                    <span className="text-[#B6FF00]">{tier.number}</span>
                    <span className="text-[#A1A1AA]">Custom Quote</span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
                    {tier.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {tier.subtitle}
                  </p>

                  <div className="mt-7 border-t border-[#272727] pt-6">
                    <p className="font-display text-3xl font-extrabold text-white">
                      Custom Quote
                    </p>
                    <p className="mt-1 text-xs text-[#A1A1AA]">
                      Quoted based on duration, style &amp; timeline
                    </p>

                    <ul className="mt-6 space-y-3 text-sm text-[#A1A1AA]">
                      {tier.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#B6FF00]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-9 pt-4">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex w-full items-center justify-center gap-2 px-5 py-4 text-xs font-semibold tracking-wider transition-colors whitespace-nowrap ${
                      tier.featured
                        ? 'bg-[#B6FF00] text-[#050505] hover:bg-[#c8ff3d]'
                        : 'border border-[#272727] bg-[#050505] text-white hover:border-[#B6FF00] hover:text-[#B6FF00]'
                    }`}
                  >
                    <span>GET A QUOTE ON WHATSAPP</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
