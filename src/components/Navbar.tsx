import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { SiteConfig } from '../config/portfolioConfig';
import { buildWhatsAppUrl } from '../utils/media';

interface NavbarProps {
  config: SiteConfig;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ config, activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappDigits,
    `Hello ${config.brandName}, I am interested in your video editing services. I would like to discuss my project.`
  );

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/88 backdrop-blur-xl border-b border-[#E6E0F5] py-3.5 shadow-[0_8px_30px_-20px_rgba(91,33,182,0.2)]'
            : 'bg-white/40 backdrop-blur-sm border-b border-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#110E1B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
          >
            Saif_<span className="text-[#7C3AED]">X</span>editz
          </a>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                    isActive ? 'text-[#5B21B6]' : 'text-[#524B68] hover:text-[#110E1B]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#5B21B6] to-[#A855F7]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#7C3AED] px-4 py-2.5 text-xs font-semibold tracking-wider text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.65)] transition-all duration-200 hover:bg-[#6D28D9] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6E0F5] bg-white text-[#110E1B] lg:hidden transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#FFFFFF] px-6 pt-24 pb-10 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col border-t border-[#E6E0F5]">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index, duration: 0.28 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`flex items-center justify-between border-b border-[#E6E0F5] py-4 font-display text-3xl font-bold tracking-tight transition-colors ${
                    activeSection === link.id ? 'text-[#7C3AED]' : 'text-[#110E1B] hover:text-[#7C3AED]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono-tech text-xs font-normal text-[#524B68]">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#7C3AED] px-6 py-4 text-sm font-semibold tracking-wider text-white"
              >
                <span>LET&apos;S TALK ON WHATSAPP</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <div className="flex flex-col gap-1 text-center text-xs text-[#524B68] font-mono-tech">
                <span>{config.whatsappNumberDisplay}</span>
                <span>{config.email}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
