import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0A0A23] px-4 py-8 text-center md:px-[30px]">
      <div className="mb-4 flex items-center justify-center gap-4">
        <a
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram (@saif_xeditz)"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-[#D1D1DC] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF00C8]/20 hover:text-[#FF00C8]"
        >
          <Instagram size={17} />
        </a>
        <a
          href={siteConfig.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          title={`WhatsApp (${siteConfig.whatsappDisplay})`}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-[#D1D1DC] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF00C8]/20 hover:text-[#FF00C8]"
        >
          <MessageCircle size={17} />
        </a>
        <a
          href={siteConfig.emailUrl}
          aria-label="Email"
          title={siteConfig.email}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-[#D1D1DC] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF00C8]/20 hover:text-[#FF00C8]"
        >
          <Mail size={17} />
        </a>
      </div>

      <p className="text-[14px] font-normal text-[#D1D1DC]">
        &copy; {year} {siteConfig.brandName}. All Rights Reserved.
      </p>
    </footer>
  );
}
