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
      className="relative border-b border-[#E6E0F5] bg-[#FAF8FF] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-b border-[#E6E0F5] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono-tech text-xs font-medium tracking-[0.18em] text-[#7C3AED]">
              PROJECT INQUIRY
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#110E1B] [text-wrap:balance]">
              LET&apos;S BUILD YOUR NEXT VIDEO.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#524B68]">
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
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`flex flex-col justify-between rounded-2xl border p-7 sm:p-8 transition-all ${
                  tier.featured
                    ? 'border-[#7C3AED] bg-gradient-to-b from-[#5B21B6] to-[#6D28D9] text-white shadow-[0_24px_56px_-20px_rgba(91,33,182,0.55)]'
                    : 'border-[#E6E0F5] bg-white text-[#110E1B] shadow-[0_10px_30px_-20px_rgba(91,33,182,0.16)] hover:border-[#7C3AED]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono-tech">
                    <span className={tier.featured ? 'text-[#DDD6FE]' : 'text-[#7C3AED] font-semibold'}>
                      {tier.number}
                    </span>
                    <span className={tier.featured ? 'text-white/80' : 'text-[#524B68]'}>
                      Custom Quote
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">
                    {tier.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      tier.featured ? 'text-white/82' : 'text-[#524B68]'
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  <div
                    className={`mt-7 border-t pt-6 ${
                      tier.featured ? 'border-white/20' : 'border-[#E6E0F5]'
                    }`}
                  >
                    <p className="font-display text-3xl font-extrabold">Custom Quote</p>
                    <p
                      className={`mt-1 text-xs ${
                        tier.featured ? 'text-white/78' : 'text-[#524B68]'
                      }`}
                    >
                      Quoted based on duration, style &amp; timeline
                    </p>

                    <ul
                      className={`mt-6 space-y-3 text-sm ${
                        tier.featured ? 'text-white/90' : 'text-[#524B68]'
                      }`}
                    >
                      {tier.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              tier.featured ? 'text-[#DDD6FE]' : 'text-[#7C3AED]'
                            }`}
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
                    className={`flex w-full items-center justify-center gap-2 rounded-lg px-5 py-4 text-xs font-semibold tracking-wider transition-colors whitespace-nowrap ${
                      tier.featured
                        ? 'bg-white text-[#5B21B6] hover:bg-[#F5F3FF]'
                        : 'bg-[#7C3AED] text-white hover:bg-[#6D28D9]'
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
