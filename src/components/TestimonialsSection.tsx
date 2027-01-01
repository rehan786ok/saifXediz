import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import type { SiteConfig } from '../config/portfolioConfig';

interface TestimonialsSectionProps {
  config: SiteConfig;
}

export function TestimonialsSection({ config }: TestimonialsSectionProps) {
  const [index, setIndex] = useState(0);

  // Strictly hidden from the public website until genuine testimonials are added and enabled.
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
      className="relative border-b border-[#272727] bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-mono-tech text-xs tracking-[0.18em] text-[#B6FF00]">
              TESTIMONIALS
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              WHAT CLIENTS SAY.
            </h2>
          </div>

          {total > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#272727] bg-[#101010] text-white hover:border-[#B6FF00] hover:text-[#B6FF00]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#272727] bg-[#101010] text-white hover:border-[#B6FF00] hover:text-[#B6FF00]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 border border-[#272727] bg-[#101010] p-8 sm:p-12">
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
                <div className="mb-4 flex items-center gap-1 text-[#B6FF00]">
                  {Array.from({ length: Math.min(5, Math.max(1, active.rating)) }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="font-display text-xl sm:text-3xl font-semibold leading-snug text-white">
                  &ldquo;{active.feedback}&rdquo;
                </blockquote>
              </div>

              <div className="flex items-center gap-4 border-t border-[#272727] pt-6 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                {active.photoUrl ? (
                  <img
                    src={active.photoUrl}
                    alt={active.name}
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 rounded-full object-cover border border-[#272727]"
                  />
                ) : (
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#272727] bg-[#161616] font-display text-lg font-bold text-[#B6FF00]">
                    {active.name.charAt(0).toUpperCase()}
                  </span>
                )}
                <div>
                  <p className="font-semibold text-white">{active.name}</p>
                  <p className="text-xs text-[#A1A1AA]">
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
