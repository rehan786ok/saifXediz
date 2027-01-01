import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  DEFAULT_SITE_CONFIG,
  type PortfolioProject,
  type SiteConfig,
} from './config/portfolioConfig';
import { clearSavedConfig, loadSavedConfig, saveConfig } from './utils/media';
import { LoadingSequence } from './components/LoadingSequence';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SkillsMarquee } from './components/SkillsMarquee';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { VideoModalPlayer } from './components/VideoModalPlayer';
import { OwnerStudioDrawer } from './components/OwnerStudioDrawer';
import { NotFoundView, PrivacyModal } from './components/PrivacyAndNotFound';

const KNOWN_SECTIONS = [
  'home',
  'about',
  'services',
  'portfolio',
  'comparison',
  'process',
  'why-choose-me',
  'testimonials',
  'pricing',
  'faq',
  'contact',
];

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(() =>
    loadSavedConfig(DEFAULT_SITE_CONFIG)
  );
  const [loaderDone, setLoaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [ownerStudioOpen, setOwnerStudioOpen] = useState(false);
  const [ownerPreviewMode, setOwnerPreviewMode] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [isNotFound, setIsNotFound] = useState(false);

  // Persist owner edits locally
  const handleUpdateConfig = useCallback((next: SiteConfig) => {
    setConfig(next);
    saveConfig(next);
  }, []);

  const handleResetConfig = useCallback(() => {
    clearSavedConfig();
    setConfig(DEFAULT_SITE_CONFIG);
  }, []);

  // Detect unmatched paths / hashes for custom 404 experience
  useEffect(() => {
    const checkRoute = () => {
      const path = window.location.pathname;
      const hash = window.location.hash.replace(/^#/, '');
      const invalidPath = path !== '/' && path !== '/index.html' && path !== '';
      const invalidHash = hash.length > 0 && !KNOWN_SECTIONS.includes(hash);
      setIsNotFound(invalidPath || invalidHash);
    };
    checkRoute();
    window.addEventListener('hashchange', checkRoute);
    window.addEventListener('popstate', checkRoute);
    return () => {
      window.removeEventListener('hashchange', checkRoute);
      window.removeEventListener('popstate', checkRoute);
    };
  }, []);

  // Track active navigation section on scroll
  useEffect(() => {
    if (isNotFound) return;
    const ids = ['home', 'about', 'services', 'portfolio', 'process', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isNotFound]);

  const handleNavigate = useCallback((sectionId: string) => {
    setIsNotFound(false);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', `/#${sectionId}`);
    } else {
      window.history.replaceState({}, '', `#${sectionId}`);
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  }, []);

  const handlePlayShowreel = useCallback(() => {
    setSelectedProject({
      id: 'saif-showreel',
      title: `${config.brandName} — Studio Showreel`,
      category: 'Motion Graphics',
      duration: '01:12',
      description:
        'A curated demonstration showreel combining kinetic typography, velocity montage pacing, commercial product grading, and sound-synced transitions.',
      tools: ['After Effects', 'Premiere Pro', 'DaVinci Resolve'],
      thumbnail: config.heroImage,
      canvasTheme: 'motion-prism',
      aspect: 'wide',
      videoUrl: '',
      isSample: true,
      year: String(new Date().getFullYear()),
    });
  }, [config.brandName, config.heroImage]);

  if (isNotFound) {
    return (
      <MotionConfig reducedMotion="user">
        <NotFoundView
          onGoHome={() => {
            window.history.pushState({}, '', '/');
            setIsNotFound(false);
            window.scrollTo({ top: 0 });
          }}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] text-white">
        {/* Global subtle film grain texture */}
        <div
          className="pointer-events-none fixed inset-0 z-[90] film-grain opacity-40"
          aria-hidden="true"
        />

        {/* Desktop-only custom cursor */}
        <CustomCursor />

        {/* Short cinematic preloader (<1.6s) */}
        {!loaderDone && <LoadingSequence onComplete={() => setLoaderDone(true)} />}

        {/* Sticky Navigation */}
        <Navbar
          config={config}
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        {/* Main Content */}
        <main>
          <HeroSection
            config={config}
            onExploreWork={() => handleNavigate('portfolio')}
            onPlayShowreel={handlePlayShowreel}
          />
          <SkillsMarquee />
          <AboutSection
            config={config}
            ownerPreviewMode={ownerPreviewMode}
            onOpenOwnerStudio={() => setOwnerStudioOpen(true)}
          />
          <ServicesSection config={config} />
          <PortfolioSection
            config={config}
            onSelectProject={setSelectedProject}
            onOpenOwnerStudio={() => setOwnerStudioOpen(true)}
          />
          <BeforeAfterSection />
          <ProcessSection config={config} />
          <WhyChooseSection config={config} />
          <TestimonialsSection config={config} />
          <PricingSection config={config} />
          <FaqSection config={config} />
          <ContactSection config={config} />
        </main>

        {/* Oversized Typography Footer */}
        <Footer
          config={config}
          onNavigate={handleNavigate}
          onOpenPrivacy={() => setPrivacyOpen(true)}
          onOpenOwnerStudio={() => setOwnerStudioOpen(true)}
        />

        {/* Fixed Floating WhatsApp Action */}
        <FloatingWhatsApp config={config} />

        {/* Fullscreen Showreel & Project Video Player */}
        <VideoModalPlayer
          project={selectedProject}
          config={config}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
        />

        {/* Owner Studio Content Manager Drawer */}
        <OwnerStudioDrawer
          open={ownerStudioOpen}
          config={config}
          ownerPreviewMode={ownerPreviewMode}
          onToggleOwnerPreview={setOwnerPreviewMode}
          onUpdateConfig={handleUpdateConfig}
          onResetConfig={handleResetConfig}
          onClose={() => setOwnerStudioOpen(false)}
        />

        {/* Privacy Policy Modal */}
        <PrivacyModal
          open={privacyOpen}
          config={config}
          onClose={() => setPrivacyOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
