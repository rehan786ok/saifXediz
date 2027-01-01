import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import type { SiteConfig } from '../config/portfolioConfig';

interface FaqSectionProps {
  config: SiteConfig;
}

export function FaqSection({ config }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative border-b border-[#272727] bg-[#101010] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mb-3 font-mono-tech text-xs tracking-[0.18em] text-[#B6FF00]">
              FAQ
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.04] tracking-tight text-white">
              COMMON QUESTIONS.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              Pricing, turnaround times, revisions, and delivery formats depend on project
              requirements and are confirmed clearly before work begins.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#272727]">
            {config.faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="border-b border-[#272727]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[#B6FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B6FF00]"
                  >
                    <span className="font-display text-lg sm:text-xl font-bold text-white">
                      {faq.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#272727] text-[#B6FF00]">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
