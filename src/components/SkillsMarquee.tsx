import { MARQUEE_ITEMS } from '../config/portfolioConfig';

export function SkillsMarquee() {
  const track = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-y border-[#E6E0F5] bg-[#FFFFFF] py-6 md:py-8"
      aria-label="Core video editing disciplines"
    >
      <div className="animate-marquee flex items-center whitespace-nowrap">
        {track.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center">
            <span className="text-stroke-purple px-5 md:px-7 font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
              {item}
            </span>
            <span
              className="text-[#7C3AED] text-xl md:text-3xl select-none"
              aria-hidden="true"
            >
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
