import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  AspectVariant,
  CanvasTheme,
  PortfolioProject,
  ProjectCategory,
  SiteConfig,
  TestimonialItem,
} from '../config/portfolioConfig';

interface OwnerStudioDrawerProps {
  open: boolean;
  config: SiteConfig;
  ownerPreviewMode: boolean;
  onToggleOwnerPreview: (enabled: boolean) => void;
  onUpdateConfig: (next: SiteConfig) => void;
  onResetConfig: () => void;
  onClose: () => void;
}

type TabKey = 'projects' | 'skills' | 'proof' | 'socials';

const CATEGORY_OPTIONS: ProjectCategory[] = [
  'Motion Graphics',
  'Gaming',
  'Business',
  'Graphics Animation',
  'Reels & Shorts',
  'Cinematic',
];

const ASPECT_OPTIONS: AspectVariant[] = ['landscape', 'wide', 'square', 'portrait'];

const THEME_OPTIONS: CanvasTheme[] = [
  'motion-prism',
  'gaming-pulse',
  'business-grid',
  'kinetic-type',
  'reels-vertical',
  'cinematic-bars',
  'infographic-flow',
  'youtube-doc',
];

export function OwnerStudioDrawer({
  open,
  config,
  ownerPreviewMode,
  onToggleOwnerPreview,
  onUpdateConfig,
  onResetConfig,
  onClose,
}: OwnerStudioDrawerProps) {
  const [tab, setTab] = useState<TabKey>('projects');
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectUrl, setNewProjectUrl] = useState('');
  const [newProjectCategory, setNewProjectCategory] =
    useState<ProjectCategory>('Motion Graphics');
  const [newProjectDuration, setNewProjectDuration] = useState('00:45');
  const [newProjectSample, setNewProjectSample] = useState(false);

  const [newTestiName, setNewTestiName] = useState('');
  const [newTestiRole, setNewTestiRole] = useState('');
  const [newTestiFeedback, setNewTestiFeedback] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const flash = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 2600);
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectTitle.trim()) return;
    const item: PortfolioProject = {
      id: `proj-${Date.now()}`,
      title: newProjectTitle.trim(),
      category: newProjectCategory,
      duration: newProjectDuration.trim() || '00:45',
      description: 'Custom portfolio entry added via Studio Settings.',
      tools: ['Premiere Pro', 'After Effects'],
      canvasTheme:
        newProjectCategory === 'Gaming'
          ? 'gaming-pulse'
          : newProjectCategory === 'Reels & Shorts'
          ? 'reels-vertical'
          : 'motion-prism',
      aspect: newProjectCategory === 'Reels & Shorts' ? 'portrait' : 'landscape',
      videoUrl: newProjectUrl.trim(),
      isSample: newProjectSample,
      credit: newProjectSample ? undefined : 'Client Work',
      year: String(new Date().getFullYear()),
    };
    onUpdateConfig({ ...config, projects: [item, ...config.projects] });
    setNewProjectTitle('');
    setNewProjectUrl('');
    flash('Project added to portfolio.');
  };

  const handleDeleteProject = (id: string) => {
    onUpdateConfig({
      ...config,
      projects: config.projects.filter((p) => p.id !== id),
    });
    flash('Project removed.');
  };

  const handleMoveProject = (index: number, delta: number) => {
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= config.projects.length) return;
    const copy = [...config.projects];
    const [moved] = copy.splice(index, 1);
    copy.splice(nextIdx, 0, moved);
    onUpdateConfig({ ...config, projects: copy });
  };

  const handlePatchProject = (id: string, patch: Partial<PortfolioProject>) => {
    onUpdateConfig({
      ...config,
      projects: config.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'saif_xeditz_config.json';
    a.click();
    URL.revokeObjectURL(url);
    flash('Configuration JSON exported.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as SiteConfig;
        if (!parsed.projects || !Array.isArray(parsed.projects)) {
          flash('Invalid config JSON format.');
          return;
        }
        onUpdateConfig(parsed);
        flash('Configuration imported successfully.');
      } catch {
        flash('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestiName.trim() || !newTestiFeedback.trim()) return;
    const entry: TestimonialItem = {
      id: `testi-${Date.now()}`,
      name: newTestiName.trim(),
      role: newTestiRole.trim() || 'Client',
      category: 'Video Editing',
      feedback: newTestiFeedback.trim(),
      rating: 5,
    };
    onUpdateConfig({
      ...config,
      testimonials: [...config.testimonials, entry],
      showTestimonials: true,
    });
    setNewTestiName('');
    setNewTestiRole('');
    setNewTestiFeedback('');
    flash('Testimonial added.');
  };

  const inputCls =
    'w-full rounded-lg border border-[#E6E0F5] bg-[#FAF8FF] px-3 py-2 text-xs text-[#110E1B] placeholder:text-[#524B68]/55 focus:border-[#7C3AED] focus:bg-white focus:outline-none';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Studio Content Manager"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[170] flex justify-end bg-[#140B29]/55 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-2xl flex-col border-l border-[#E6E0F5] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E6E0F5] px-6 py-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#110E1B]">
                  Studio Settings
                </h2>
                <p className="text-xs text-[#524B68]">
                  Manage portfolio items, confirmed skills, stats, testimonials &amp; social links. Saved locally.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close studio settings"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6E0F5] text-[#110E1B] hover:border-[#7C3AED] hover:text-[#7C3AED]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-1 overflow-x-auto border-b border-[#E6E0F5] px-6 py-2">
              {(
                [
                  { id: 'projects', label: 'Portfolio' },
                  { id: 'skills', label: 'Skills' },
                  { id: 'proof', label: 'Stats & Reviews' },
                  { id: 'socials', label: 'Socials & Backup' },
                ] as Array<{ id: TabKey; label: string }>
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    tab === item.id
                      ? 'bg-[#7C3AED] text-white font-semibold'
                      : 'text-[#524B68] hover:text-[#110E1B]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {statusMessage && (
              <div className="border-b border-[#E6E0F5] bg-[#EDE9FE] px-6 py-2 text-xs font-medium text-[#5B21B6]">
                {statusMessage}
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {tab === 'projects' && (
                <>
                  <form
                    onSubmit={handleAddProject}
                    className="space-y-3 rounded-xl border border-[#E6E0F5] bg-[#FAF8FF] p-4"
                  >
                    <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#7C3AED]">
                      ADD PORTFOLIO PROJECT
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Project title *"
                        value={newProjectTitle}
                        onChange={(e) => setNewProjectTitle(e.target.value)}
                        className={inputCls}
                      />
                      <select
                        value={newProjectCategory}
                        onChange={(e) =>
                          setNewProjectCategory(e.target.value as ProjectCategory)
                        }
                        className={inputCls}
                      >
                        {CATEGORY_OPTIONS.map((c) => (
                          <option key={c} value={c} className="bg-white">
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        placeholder="YouTube, Vimeo, or MP4 URL"
                        value={newProjectUrl}
                        onChange={(e) => setNewProjectUrl(e.target.value)}
                        className={`${inputCls} sm:col-span-2`}
                      />
                      <input
                        type="text"
                        placeholder="00:45"
                        value={newProjectDuration}
                        onChange={(e) => setNewProjectDuration(e.target.value)}
                        className={inputCls}
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="inline-flex items-center gap-2 text-xs text-[#524B68]">
                        <input
                          type="checkbox"
                          checked={newProjectSample}
                          onChange={(e) => setNewProjectSample(e.target.checked)}
                          className="accent-[#7C3AED]"
                        />
                        Mark as Sample Demo
                      </label>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6D28D9]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add Project
                      </button>
                    </div>
                  </form>

                  <div className="space-y-3">
                    {config.projects.map((p, idx) => (
                      <div
                        key={p.id}
                        className="space-y-2.5 rounded-xl border border-[#E6E0F5] bg-white p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <input
                            type="text"
                            value={p.title}
                            onChange={(e) =>
                              handlePatchProject(p.id, { title: e.target.value })
                            }
                            aria-label="Project title"
                            className={`${inputCls} font-semibold`}
                          />
                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleMoveProject(idx, -1)}
                              disabled={idx === 0}
                              aria-label="Move project up"
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#E6E0F5] text-[#524B68] hover:text-[#7C3AED] disabled:opacity-30"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveProject(idx, 1)}
                              disabled={idx === config.projects.length - 1}
                              aria-label="Move project down"
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#E6E0F5] text-[#524B68] hover:text-[#7C3AED] disabled:opacity-30"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProject(p.id)}
                              aria-label="Remove project"
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#E6E0F5] text-red-500 hover:border-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="grid gap-2 sm:grid-cols-3">
                          <select
                            value={p.category}
                            onChange={(e) =>
                              handlePatchProject(p.id, {
                                category: e.target.value as ProjectCategory,
                              })
                            }
                            className={inputCls}
                          >
                            {CATEGORY_OPTIONS.map((c) => (
                              <option key={c} value={c} className="bg-white">
                                {c}
                              </option>
                            ))}
                          </select>
                          <select
                            value={p.aspect}
                            onChange={(e) =>
                              handlePatchProject(p.id, {
                                aspect: e.target.value as AspectVariant,
                              })
                            }
                            className={inputCls}
                          >
                            {ASPECT_OPTIONS.map((a) => (
                              <option key={a} value={a} className="bg-white">
                                Aspect: {a}
                              </option>
                            ))}
                          </select>
                          <select
                            value={p.canvasTheme}
                            onChange={(e) =>
                              handlePatchProject(p.id, {
                                canvasTheme: e.target.value as CanvasTheme,
                              })
                            }
                            className={inputCls}
                          >
                            {THEME_OPTIONS.map((th) => (
                              <option key={th} value={th} className="bg-white">
                                {th}
                              </option>
                            ))}
                          </select>
                        </div>

                        <input
                          type="text"
                          value={p.videoUrl}
                          placeholder="Paste YouTube, Vimeo, or MP4 video URL..."
                          onChange={(e) =>
                            handlePatchProject(p.id, { videoUrl: e.target.value })
                          }
                          className={inputCls}
                        />

                        <label className="inline-flex items-center gap-2 text-xs text-[#524B68]">
                          <input
                            type="checkbox"
                            checked={p.isSample}
                            onChange={(e) =>
                              handlePatchProject(p.id, { isSample: e.target.checked })
                            }
                            className="accent-[#7C3AED]"
                          />
                          Sample Demo (uncheck when replaced with real client work)
                        </label>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {tab === 'skills' && (
                <div className="space-y-4">
                  <label className="flex items-center justify-between rounded-xl border border-[#E6E0F5] bg-[#FAF8FF] p-4 text-xs">
                    <span className="font-medium text-[#110E1B]">
                      Show unconfirmed skills in owner preview mode
                    </span>
                    <input
                      type="checkbox"
                      checked={ownerPreviewMode}
                      onChange={(e) => onToggleOwnerPreview(e.target.checked)}
                      className="h-4 w-4 accent-[#7C3AED]"
                    />
                  </label>

                  <div className="space-y-2">
                    {config.softwareSkills.map((skill) => (
                      <label
                        key={skill.id}
                        className="flex items-center justify-between rounded-xl border border-[#E6E0F5] bg-white p-4"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#110E1B]">{skill.name}</p>
                          <p className="text-xs text-[#524B68]">{skill.role}</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={skill.confirmed}
                          onChange={(e) =>
                            onUpdateConfig({
                              ...config,
                              softwareSkills: config.softwareSkills.map((s) =>
                                s.id === skill.id
                                  ? { ...s, confirmed: e.target.checked }
                                  : s
                              ),
                            })
                          }
                          className="h-4 w-4 accent-[#7C3AED]"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'proof' && (
                <div className="space-y-6">
                  <div className="space-y-3 rounded-xl border border-[#E6E0F5] bg-[#FAF8FF] p-4">
                    <label className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#7C3AED]">
                        VERIFIED STATISTICS (HIDDEN BY DEFAULT)
                      </span>
                      <input
                        type="checkbox"
                        checked={config.showStats}
                        onChange={(e) =>
                          onUpdateConfig({ ...config, showStats: e.target.checked })
                        }
                        className="h-4 w-4 accent-[#7C3AED]"
                      />
                    </label>
                    <p className="text-xs text-[#524B68]">
                      Only enable after entering real verified numbers. Blank values remain hidden.
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {config.stats.map((stat) => (
                        <div key={stat.id}>
                          <label className="mb-1 block text-[11px] text-[#524B68]">
                            {stat.label}
                          </label>
                          <input
                            type="text"
                            value={stat.value}
                            placeholder="Enter real figure"
                            onChange={(e) =>
                              onUpdateConfig({
                                ...config,
                                stats: config.stats.map((s) =>
                                  s.id === stat.id ? { ...s, value: e.target.value } : s
                                ),
                              })
                            }
                            className={inputCls}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 rounded-xl border border-[#E6E0F5] bg-[#FAF8FF] p-4">
                    <label className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#7C3AED]">
                        CLIENT TESTIMONIALS (HIDDEN WHEN EMPTY)
                      </span>
                      <input
                        type="checkbox"
                        checked={config.showTestimonials}
                        onChange={(e) =>
                          onUpdateConfig({
                            ...config,
                            showTestimonials: e.target.checked,
                          })
                        }
                        className="h-4 w-4 accent-[#7C3AED]"
                      />
                    </label>

                    <form onSubmit={handleAddTestimonial} className="space-y-2.5 pt-2">
                      <div className="grid gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          placeholder="Client name"
                          value={newTestiName}
                          onChange={(e) => setNewTestiName(e.target.value)}
                          className={inputCls}
                        />
                        <input
                          type="text"
                          placeholder="Role / Brand"
                          value={newTestiRole}
                          onChange={(e) => setNewTestiRole(e.target.value)}
                          className={inputCls}
                        />
                      </div>
                      <textarea
                        rows={2}
                        placeholder="Genuine client feedback quote..."
                        value={newTestiFeedback}
                        onChange={(e) => setNewTestiFeedback(e.target.value)}
                        className={inputCls}
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add Verified Testimonial
                      </button>
                    </form>

                    {config.testimonials.length > 0 && (
                      <div className="mt-3 space-y-2 border-t border-[#E6E0F5] pt-3">
                        {config.testimonials.map((t) => (
                          <div
                            key={t.id}
                            className="flex items-start justify-between gap-3 rounded-lg border border-[#E6E0F5] bg-white p-3"
                          >
                            <div>
                              <p className="text-xs font-semibold text-[#110E1B]">
                                {t.name} · {t.role}
                              </p>
                              <p className="mt-1 text-xs text-[#524B68]">{t.feedback}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateConfig({
                                  ...config,
                                  testimonials: config.testimonials.filter(
                                    (x) => x.id !== t.id
                                  ),
                                })
                              }
                              aria-label="Delete testimonial"
                              className="text-red-500 hover:text-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {tab === 'socials' && (
                <div className="space-y-5">
                  <div className="space-y-3 rounded-xl border border-[#E6E0F5] bg-[#FAF8FF] p-4">
                    <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#7C3AED]">
                      SOCIAL PROFILE LINKS (HIDDEN UNTIL FILLED)
                    </p>
                    <div>
                      <label className="mb-1 block text-xs text-[#524B68]">Instagram URL</label>
                      <input
                        type="url"
                        value={config.socials.instagram}
                        placeholder="https://instagram.com/..."
                        onChange={(e) =>
                          onUpdateConfig({
                            ...config,
                            socials: { ...config.socials, instagram: e.target.value },
                          })
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-[#524B68]">YouTube URL</label>
                      <input
                        type="url"
                        value={config.socials.youtube}
                        placeholder="https://youtube.com/@..."
                        onChange={(e) =>
                          onUpdateConfig({
                            ...config,
                            socials: { ...config.socials, youtube: e.target.value },
                          })
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-[#524B68]">Behance URL</label>
                      <input
                        type="url"
                        value={config.socials.behance}
                        placeholder="https://behance.net/..."
                        onChange={(e) =>
                          onUpdateConfig({
                            ...config,
                            socials: { ...config.socials, behance: e.target.value },
                          })
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="space-y-3 rounded-xl border border-[#E6E0F5] bg-[#FAF8FF] p-4">
                    <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#7C3AED]">
                      EXPORT / IMPORT CONFIGURATION
                    </p>
                    <p className="text-xs text-[#524B68]">
                      Backup your edits or paste them directly into{' '}
                      <code className="font-medium text-[#110E1B]">src/config/portfolioConfig.ts</code> for
                      permanent publishing.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleExportJson}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Export JSON
                      </button>

                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E6E0F5] bg-white px-4 py-2 text-xs font-medium text-[#110E1B] hover:border-[#7C3AED]">
                        <Upload className="h-3.5 w-3.5" />
                        Import JSON
                        <input
                          type="file"
                          accept="application/json"
                          onChange={handleImportJson}
                          className="sr-only"
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => {
                          onResetConfig();
                          flash('Reset to default portfolio configuration.');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E0F5] px-4 py-2 text-xs font-medium text-[#524B68] hover:text-[#110E1B]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset Defaults
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
