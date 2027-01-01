import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, SlidersHorizontal } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
  type SiteConfig,
} from '../config/portfolioConfig';
import { CanvasMotionPreview } from './CanvasMotionPreview';

interface PortfolioSectionProps {
  config: SiteConfig;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenOwnerStudio: () => void;
}

export function PortfolioSection({
  config,
  onSelectProject,
  onOpenOwnerStudio,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All Projects' | ProjectCategory>(
    'All Projects'
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered =
    activeCategory === 'All Projects'
      ? config.projects
      : config.projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="relative border-b border-[#E6E0F5] bg-[#FAF8FF] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 border-b border-[#E6E0F5] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 font-mono-tech text-xs font-medium tracking-[0.18em] text-[#7C3AED]">
              PORTFOLIO
            </p>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#110E1B]">
              SELECTED WORK.
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#524B68]">
              Different styles. Different stories. One creative vision.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenOwnerStudio}
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#D8CCF5] bg-white px-4 py-2.5 text-xs font-medium text-[#524B68] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Manage Portfolio</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by category">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                  isActive
                    ? 'bg-[#7C3AED] text-white font-semibold shadow-[0_8px_20px_-8px_rgba(124,58,237,0.75)]'
                    : 'border border-[#E6E0F5] bg-white text-[#524B68] hover:border-[#7C3AED]/50 hover:text-[#110E1B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              let colSpanClass = 'lg:col-span-6';
              let aspectClass = 'aspect-video';

              if (activeCategory === 'All Projects') {
                if (project.aspect === 'wide' || idx === 0) {
                  colSpanClass = 'lg:col-span-8';
                  aspectClass = 'aspect-[16/9]';
                } else if (project.aspect === 'portrait') {
                  colSpanClass = 'lg:col-span-4';
                  aspectClass = 'aspect-[3/4] md:aspect-[4/5] lg:aspect-[9/13]';
                } else if (project.aspect === 'square') {
                  colSpanClass = 'lg:col-span-4';
                  aspectClass = 'aspect-square';
                } else {
                  colSpanClass = idx % 5 === 1 ? 'lg:col-span-4' : 'lg:col-span-6';
                  aspectClass = idx % 5 === 1 ? 'aspect-[4/3]' : 'aspect-video';
                }
              } else if (project.aspect === 'portrait') {
                colSpanClass = 'lg:col-span-4';
                aspectClass = 'aspect-[9/14]';
              }

              const isHovered = hoveredId === project.id;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`${colSpanClass} group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6E0F5] bg-white shadow-[0_10px_34px_-22px_rgba(91,33,182,0.22)] transition-all duration-300 hover:border-[#7C3AED]/50 shadow-studio-hover`}
                >
                  <button
                    type="button"
                    data-cursor="PLAY"
                    onClick={() => onSelectProject(project)}
                    onMouseEnter={() => setHoveredId(project.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`relative block w-full overflow-hidden bg-[#F5F0FF] text-left ${aspectClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7C3AED]`}
                  >
                    {project.thumbnail ? (
                      <>
                        <img
                          src={project.thumbnail}
                          alt={project.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
                            isHovered ? 'scale-105' : 'scale-100'
                          }`}
                        />
                        <div
                          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 mix-blend-screen ${
                            isHovered ? 'opacity-45' : 'opacity-0'
                          }`}
                        >
                          <CanvasMotionPreview
                            theme={project.canvasTheme}
                            active={isHovered}
                            label={project.title}
                            variant="dark"
                          />
                        </div>
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160C2E]/82 via-[#160C2E]/10 to-transparent"
                          aria-hidden="true"
                        />
                      </>
                    ) : (
                      <>
                        <div className="h-full w-full">
                          <CanvasMotionPreview
                            theme={project.canvasTheme}
                            active={isHovered}
                            label={project.category}
                            variant="light"
                          />
                        </div>
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#FFFFFF]/70 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                      </>
                    )}

                    {/* Center Play Control */}
                    <span
                      className="absolute inset-0 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/60 bg-white/90 text-[#6D28D9] shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white">
                        <Play className="h-5 w-5 fill-current translate-x-0.5" />
                      </span>
                    </span>

                    <div
                      className={`absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono-tech ${
                        project.thumbnail ? 'text-white/90' : 'text-[#524B68]'
                      }`}
                    >
                      <span>{project.duration}</span>
                      <span
                        className={
                          project.isSample
                            ? project.thumbnail
                              ? 'text-[#DDD6FE]'
                              : 'text-[#7C3AED] font-semibold'
                            : ''
                        }
                      >
                        {project.isSample ? 'Sample Demo' : project.credit || 'Client Work'}
                      </span>
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[#524B68]">
                        <span className="text-[#7C3AED]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.tools.join(' / ')}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#110E1B] transition-colors group-hover:text-[#7C3AED]">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left focus-visible:outline-none focus-visible:underline"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#524B68] line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-[#E6E0F5] bg-white p-12 text-center">
            <p className="text-sm text-[#524B68]">
              No projects in this category yet. Switch filters or add a new project in Manage Portfolio.
            </p>
          </div>
        )}

        <p className="mt-8 text-xs text-[#524B68]">
          Note: Slots labeled <span className="font-medium text-[#7C3AED]">Sample Demo</span> are original demonstration previews crafted to showcase editing styles and motion formats until final client videos are uploaded.
        </p>
      </div>
    </section>
  );
}
