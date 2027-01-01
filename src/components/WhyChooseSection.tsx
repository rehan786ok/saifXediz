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
      className="relative border-b border-[#272727] bg-[#101010] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono-tech text-xs tracking-[0.18em] text-[#B6FF00]">
              WHY CHOOSE ME
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              EVERY FRAME MATTERS.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Direct creative collaboration from start to finish—no middle layers, no
            cookie-cutter templates, just sharp editorial execution.
          </p>
        </div>

        {/* 10 Professional Qualities Hairline Grid */}
        <div className="mt-12 grid grid-cols-1 gap-px bg-[#272727] border border-[#272727] sm:grid-cols-2 lg:grid-cols-5">
          {config.qualities.map((quality, index) => (
            <motion.div
              key={quality}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.03 }}
              className="flex flex-col justify-between bg-[#0a0a0a] p-6 min-h-[124px] transition-colors hover:bg-[#161616]"
            >
              <span className="font-mono-tech text-xs text-[#B6FF00]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-display text-base sm:text-lg font-bold leading-snug text-white">
                {quality}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Optional Verified Statistics Row (Strictly hidden until owner enters real verified figures) */}
        {displayStats && (
          <div className="mt-10 grid grid-cols-2 gap-px bg-[#272727] border border-[#272727] md:grid-cols-4">
            {verifiedStats.map((stat) => (
              <div key={stat.id} className="bg-[#050505] p-6 sm:p-8">
                <p className="font-display text-3xl sm:text-5xl font-extrabold tabular-nums text-[#B6FF00]">
                  {stat.value}
                </p>
                <p className="mt-2 font-mono-tech text-xs text-[#A1A1AA]">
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
