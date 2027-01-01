import { motion } from 'framer-motion';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import type { SiteConfig } from '../config/portfolioConfig';
import { buildWhatsAppUrl } from '../utils/media';

interface AboutSectionProps {
  config: SiteConfig;
  ownerPreviewMode: boolean;
  onOpenOwnerStudio: () => void;
}

export function AboutSection({
  config,
  ownerPreviewMode,
  onOpenOwnerStudio,
}: AboutSectionProps) {
  const visibleSkills = config.softwareSkills.filter((skill) =>
    ownerPreviewMode && config.showUnconfirmedInPreview ? true : skill.confirmed
  );

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappDigits,
    `Hello ${config.brandName}, I'd love to collaborate and create a video project together.`
  );

  return (
    <section
      id="about"
      className="relative border-b border-[#E6E0F5] bg-[#FAF8FF] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-[#E6E0F5] bg-white p-2 shadow-studio">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <img
                  src={config.aboutImage}
                  alt="Saif_Xeditz working inside a color grading and editing suite"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E103C]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-xs font-mono-tech text-white/85">
                  <span>POST-PRODUCTION SUITE</span>
                  <span className="text-[#DDD6FE]">10-BIT COLOR · 24 FPS</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="mb-4 font-mono-tech text-xs font-medium tracking-[0.18em] text-[#7C3AED]">
                ABOUT ME
              </p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.05] tracking-tight text-[#110E1B] [text-wrap:balance]"
              >
                THE CREATIVE MIND BEHIND THE EDIT.
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 max-w-2xl space-y-5 text-base leading-relaxed text-[#524B68]"
              >
                <p>
                  I&apos;m Saif_Xeditz, a passionate independent video editor and motion
                  graphics designer dedicated to transforming ordinary footage into
                  extraordinary visual experiences.
                </p>
                <p>
                  From high-energy gaming montages to professional business advertisements, I
                  combine creative storytelling, precise editing, dynamic motion graphics, and
                  attention to detail to create videos that connect with audiences.
                </p>
                <p className="font-medium text-[#110E1B]">
                  Every frame has a purpose. Every transition tells a story. Every project
                  deserves its own creative identity.
                </p>
              </motion.div>

              <div className="mt-12 border-t border-[#E6E0F5] pt-8">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[#524B68]">
                    SOFTWARE EXPERTISE
                  </h3>
                  <button
                    type="button"
                    onClick={onOpenOwnerStudio}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#524B68] transition-colors hover:text-[#7C3AED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit Confirmed Skills</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                  {visibleSkills.map((skill) => (
                    <motion.div
                      key={skill.id}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-start gap-3.5 rounded-xl border border-[#E6E0F5] bg-white p-4 shadow-[0_6px_20px_-14px_rgba(91,33,182,0.18)] transition-colors hover:border-[#7C3AED]/45"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EDE9FE] font-display text-sm font-bold text-[#6D28D9]">
                        {skill.shortCode}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#110E1B]">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#524B68]">
                          {skill.role}
                          {!skill.confirmed && ownerPreviewMode ? ' · Unconfirmed' : ''}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-[#524B68]/85">
                  Showing verified editing tools. Additional tools can be confirmed or hidden anytime in Studio Settings.
                </p>
              </div>
            </div>

            <div className="mt-10 pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-7 py-4 text-xs font-semibold tracking-wider text-white shadow-[0_14px_32px_-12px_rgba(124,58,237,0.7)] transition-colors hover:bg-[#6D28D9] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
              >
                <span>LET&apos;S CREATE SOMETHING</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
