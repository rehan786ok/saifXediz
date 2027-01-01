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
      className="relative border-b border-[#272727] bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col gap-6 border-b border-[#272727] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 font-mono-tech text-xs tracking-[0.18em] text-[#B6FF00]">
              PORTFOLIO
            </p>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
              SELECTED WORK.
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#A1A1AA]">
              Different styles. Different stories. One creative vision.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenOwnerStudio}
            className="inline-flex w-fit items-center gap-2 border border-[#272727] bg-[#101010] px-4 py-2.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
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
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] ${
                  isActive
                    ? 'bg-[#B6FF00] text-[#050505] font-semibold'
                    : 'bg-[#101010] border border-[#272727] text-[#A1A1AA] hover:text-white hover:border-white/30'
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
              // Editorial asymmetric spans only on "All Projects" view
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
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`${colSpanClass} group flex flex-col justify-between border border-[#272727] bg-[#101010] transition-colors duration-300 hover:border-[#B6FF00]/60`}
                >
                  <button
                    type="button"
                    data-cursor="PLAY"
                    onClick={() => onSelectProject(project)}
                    onMouseEnter={() => setHoveredId(project.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`relative block w-full overflow-hidden bg-[#050505] text-left ${aspectClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B6FF00]`}
                  >
                    {/* Thumbnail or Bespoke Motion Preview */}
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
                        {/* Hover motion preview layer */}
                        <div
                          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 mix-blend-screen ${
                            isHovered ? 'opacity-45' : 'opacity-0'
                          }`}
                        >
                          <CanvasMotionPreview
                            theme={project.canvasTheme}
                            active={isHovered}
                            label={project.title}
                          />
                        </div>
                      </>
                    ) : (
                      <div className="h-full w-full">
                        <CanvasMotionPreview
                          theme={project.canvasTheme}
                          active={isHovered}
                          label={project.category}
                        />
                      </div>
                    )}

                    {/* Contrast scrim for play control & readability */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/15 to-transparent transition-opacity duration-300 group-hover:from-[#050505]/92"
                      aria-hidden="true"
                    />

                    {/* Subtle Center Play Button */}
                    <span
                      className="absolute inset-0 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-[#050505]/70 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#B6FF00] group-hover:bg-[#B6FF00] group-hover:text-[#050505]">
                        <Play className="h-5 w-5 fill-current translate-x-0.5" />
                      </span>
                    </span>

                    {/* Quiet Bottom-Left Duration & Sample Indicator (unboxed, zero pills) */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono-tech text-white/85">
                      <span>{project.duration}</span>
                      <span className={project.isSample ? 'text-[#B6FF00]' : 'text-white/80'}>
                        {project.isSample ? 'Sample Demo' : project.credit || 'Client Work'}
                      </span>
                    </div>
                  </button>

                  {/* Project Info Footer (clean unboxed metadata with middot separators) */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[#A1A1AA]">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.tools.join(' / ')}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-[#B6FF00]">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left focus-visible:outline-none focus-visible:underline"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA] line-clamp-2">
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
          <div className="mt-10 border border-[#272727] bg-[#101010] p-12 text-center">
            <p className="text-sm text-[#A1A1AA]">
              No projects in this category yet. Switch filters or add a new project in Manage Portfolio.
            </p>
          </div>
        )}

        <p className="mt-8 text-xs text-[#A1A1AA]/85">
          Note: Slots labeled <span className="text-[#B6FF00]">Sample Demo</span> are original demonstration previews crafted to showcase editing styles and motion formats until final client videos are uploaded.
        </p>
      </div>
    </section>
  );
}
