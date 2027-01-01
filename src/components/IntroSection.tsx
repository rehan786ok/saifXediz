import { motion } from 'framer-motion';
import { siteConfig } from '../data/portfolioData';

export default function IntroSection() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (!el) return;
    const navOffset = 70;
    const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const headingWords = [
    { text: siteConfig.introHeadingAccent, gradient: true },
    ...siteConfig.introHeadingWhite.split(' ').map((word) => ({
      text: word,
      gradient: false,
    })),
  ];

  return (
    <section
      aria-label="Introduction"
      className="w-full bg-[#0A0A23] px-4 pb-16 pt-8 md:px-[30px] md:pb-20 md:pt-12"
    >
      <div className="w-full">
        {/* Smooth word-by-word upward reveal */}
        <h1 className="flex flex-wrap gap-x-2.5 text-left text-[clamp(28px,4vw,36px)] font-extrabold leading-[1.3] tracking-tight">
          {headingWords.map((word, idx) => (
            <span key={`${word.text}-${idx}`} className="inline-block overflow-hidden pb-1">
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.62,
                  delay: idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block ${
                  word.gradient ? 'text-gradient-brand' : 'text-white'
                }`}
              >
                {word.text}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Soft fade-up description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-[520px] text-left text-[15px] font-normal leading-[1.65] text-[#D1D1DC] md:text-[16px]"
        >
          {siteConfig.introBody}
        </motion.p>

        {/* Smooth horizontal reveal & animated gradient hover CTA */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.94, x: -18 }}
          whileInView={{ opacity: 1, scaleX: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 w-full origin-left"
        >
          <motion.button
            type="button"
            onClick={scrollToProjects}
            whileHover={{ scale: 1.008 }}
            whileTap={{ scale: 0.992 }}
            className="bg-gradient-cta flex h-[48px] w-full cursor-pointer items-center justify-start rounded-full px-[24px] text-left text-[16px] font-semibold text-white hover:shadow-[0_12px_30px_-8px_rgba(255,0,153,0.58)]"
          >
            View Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
