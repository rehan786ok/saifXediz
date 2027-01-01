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
      className="relative border-b border-[#272727] bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(12% 0% 0% 0%)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative h-full min-h-[380px] overflow-hidden border border-[#272727] bg-[#101010]">
              <img
                src={config.aboutImage}
                alt="Saif_Xeditz working inside a dark color grading and editing suite"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-xs font-mono-tech text-[#A1A1AA]">
                <span>POST-PRODUCTION SUITE</span>
                <span className="text-[#B6FF00]">10-BIT COLOR · 24 FPS</span>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="mb-4 font-mono-tech text-xs tracking-[0.18em] text-[#B6FF00]">
                ABOUT ME
              </p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.05] tracking-tight text-white [text-wrap:balance]"
              >
                THE CREATIVE MIND BEHIND THE EDIT.
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 max-w-2xl space-y-5 text-base leading-relaxed text-[#A1A1AA]"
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
                <p className="text-white/90 font-medium">
                  Every frame has a purpose. Every transition tells a story. Every project
                  deserves its own creative identity.
                </p>
              </motion.div>

              {/* Editable Software Expertise */}
              <div className="mt-12 border-t border-[#272727] pt-8">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-mono-tech text-xs tracking-[0.16em] text-[#A1A1AA]">
                    SOFTWARE EXPERTISE
                  </h3>
                  <button
                    type="button"
                    onClick={onOpenOwnerStudio}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#A1A1AA] transition-colors hover:text-[#B6FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit Confirmed Skills</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-px bg-[#272727] sm:grid-cols-2 md:grid-cols-3 border border-[#272727]">
                  {visibleSkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex items-start gap-3.5 bg-[#101010] p-4 transition-colors hover:bg-[#161616]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#272727] bg-[#050505] font-display text-sm font-bold text-[#B6FF00]">
                        {skill.shortCode}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#A1A1AA]">
                          {skill.role}
                          {!skill.confirmed && ownerPreviewMode ? ' · Unconfirmed' : ''}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-[#A1A1AA]/80">
                  Showing verified editing tools. Additional tools can be confirmed or hidden anytime in Studio Settings.
                </p>
              </div>
            </div>

            <div className="mt-10 pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#B6FF00] px-7 py-4 text-xs font-semibold tracking-wider text-[#050505] transition-colors hover:bg-[#c8ff3d] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
