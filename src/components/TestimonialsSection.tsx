import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import type { SiteConfig } from '../config/portfolioConfig';

interface TestimonialsSectionProps {
  config: SiteConfig;
}

export function TestimonialsSection({ config }: TestimonialsSectionProps) {
  const [index, setIndex] = useState(0);

  if (!config.showTestimonials || config.testimonials.length === 0) {
    return null;
  }

  const total = config.testimonials.length;
  const active = config.testimonials[index % total];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section
      id="testimonials"
      className="relative border-b border-[#E6E0F5] bg-[#FAF8FF] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-mono-tech text-xs font-medium tracking-[0.18em] text-[#7C3AED]">
              TESTIMONIALS
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#110E1B]">
              WHAT CLIENTS SAY.
            </h2>
          </div>

          {total > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E6E0F5] bg-white text-[#110E1B] hover:border-[#7C3AED] hover:text-[#7C3AED]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E6E0F5] bg-white text-[#110E1B] hover:border-[#7C3AED] hover:text-[#7C3AED]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 rounded-2xl border border-[#E6E0F5] bg-white p-8 sm:p-12 shadow-studio">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="grid gap-8 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-8">
                <div className="mb-4 flex items-center gap-1 text-[#7C3AED]">
                  {Array.from({ length: Math.min(5, Math.max(1, active.rating)) }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="font-display text-xl sm:text-3xl font-semibold leading-snug text-[#110E1B]">
                  &ldquo;{active.feedback}&rdquo;
                </blockquote>
              </div>

              <div className="flex items-center gap-4 border-t border-[#E6E0F5] pt-6 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                {active.photoUrl ? (
                  <img
                    src={active.photoUrl}
                    alt={active.name}
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 rounded-full object-cover border border-[#E6E0F5]"
                  />
                ) : (
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] font-display text-lg font-bold text-[#6D28D9]">
                    {active.name.charAt(0).toUpperCase()}
                  </span>
                )}
                <div>
                  <p className="font-semibold text-[#110E1B]">{active.name}</p>
                  <p className="text-xs text-[#524B68]">
                    {active.role} · {active.category}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
