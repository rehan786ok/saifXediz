import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', targetId: 'home' },
  { label: 'Projects', targetId: 'projects' },
  { label: 'Contact', targetId: 'contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (targetId: string) => {
    setMenuOpen(false);
    const el = document.getElementById(targetId);
    if (!el) return;
    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const navOffset = 70;
    const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 w-full bg-[#0A0A23] transition-colors duration-200 ${
        scrolled ? 'bg-[#0A0A23]/95 backdrop-blur-sm' : 'bg-[#0A0A23]'
      }`}
    >
      <div className="flex h-[70px] w-full items-center justify-between px-4 md:px-[30px]">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="text-gradient-brand whitespace-nowrap text-[20px] font-extrabold tracking-tight"
          aria-label={`${siteConfig.brandName} Home`}
        >
          {siteConfig.brandName}
        </a>

        {/* Desktop links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-[24px] sm:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.targetId}
              href={`#${link.targetId}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.targetId);
              }}
              className="whitespace-nowrap text-[16px] font-normal text-white transition-colors duration-200 hover:text-[#FF00C8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:text-[#FF00C8] sm:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Compact mobile dropdown */}
      {menuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="flex flex-col gap-1 bg-[#0A0A23] px-4 pb-4 pt-1 sm:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.targetId}
              href={`#${link.targetId}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.targetId);
              }}
              className="rounded-lg px-2 py-2.5 text-[16px] font-normal text-white transition-colors hover:bg-white/5 hover:text-[#FF00C8]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </motion.header>
  );
}
