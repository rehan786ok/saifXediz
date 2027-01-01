import { motion } from 'framer-motion';
import type { SiteConfig } from '../config/portfolioConfig';

interface WhyChooseSectionProps {
  config: SiteConfig;
}

export function WhyChooseSection({ config }: WhyChooseSectionProps) {
  const verifiedStats = config.stats.filter((s) => s.value.trim().length > 0);
  const displayStats = config.showStats && verifiedStats.length > 0;

  return (
    <section
      id="why-choose-me"
      className="relative border-b border-[#E6E0F5] bg-[#FFFFFF] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono-tech text-xs font-medium tracking-[0.18em] text-[#7C3AED]">
              WHY CHOOSE ME
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#110E1B]">
              EVERY FRAME MATTERS.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#524B68]">
            Direct creative collaboration from start to finish—no middle layers, no
            cookie-cutter templates, just sharp editorial execution.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {config.qualities.map((quality, index) => (
            <motion.div
              key={quality}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              className="flex min-h-[128px] flex-col justify-between rounded-xl border border-[#E6E0F5] bg-[#FAF8FF] p-6 transition-colors hover:border-[#7C3AED]/50 hover:bg-white"
            >
              <span className="font-mono-tech text-xs font-semibold text-[#7C3AED]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-display text-base sm:text-lg font-bold leading-snug text-[#110E1B]">
                {quality}
              </h3>
            </motion.div>
          ))}
        </div>

        {displayStats && (
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {verifiedStats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-[#E6E0F5] bg-gradient-to-br from-[#FFFFFF] to-[#F3EEFF] p-6 sm:p-8"
              >
                <p className="font-display text-3xl sm:text-5xl font-extrabold tabular-nums text-[#7C3AED]">
                  {stat.value}
                </p>
                <p className="mt-2 font-mono-tech text-xs text-[#524B68]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
