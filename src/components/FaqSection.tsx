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
      className="relative border-b border-[#E6E0F5] bg-[#FFFFFF] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mb-3 font-mono-tech text-xs font-medium tracking-[0.18em] text-[#7C3AED]">
              FAQ
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.04] tracking-tight text-[#110E1B]">
              COMMON QUESTIONS.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#524B68]">
              Pricing, turnaround times, revisions, and delivery formats depend on project
              requirements and are confirmed clearly before work begins.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#E6E0F5]">
            {config.faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="border-b border-[#E6E0F5]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[#7C3AED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7C3AED]"
                  >
                    <span className="font-display text-lg sm:text-xl font-bold text-[#110E1B]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isOpen
                          ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                          : 'border-[#E6E0F5] bg-[#FAF8FF] text-[#7C3AED]'
                      }`}
                    >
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
                        <p className="max-w-2xl pb-6 text-sm sm:text-base leading-relaxed text-[#524B68]">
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
