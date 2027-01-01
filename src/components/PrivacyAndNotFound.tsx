import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import type { SiteConfig } from '../config/portfolioConfig';

interface PrivacyModalProps {
  open: boolean;
  config: SiteConfig;
  onClose: () => void;
}

export function PrivacyModal({ open, config, onClose }: PrivacyModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Privacy Policy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[160] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[#272727] bg-[#101010] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#272727] pb-4">
              <h2 className="font-display text-2xl font-bold text-white">Privacy Policy</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close privacy policy"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#272727] text-white hover:border-[#B6FF00] hover:text-[#B6FF00]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#A1A1AA]">
              <p>
                This website represents the personal video editing portfolio of{' '}
                <strong className="text-white">{config.brandName}</strong>.
              </p>
              <p>
                <strong className="text-white">Inquiry Form Data:</strong> Project inquiry
                details entered in the contact form stay strictly inside your browser until you
                choose to open WhatsApp or your email client to send the formatted message. No
                personal data is sold or stored on third-party marketing databases.
              </p>
              <p>
                <strong className="text-white">Local Studio Settings:</strong> Changes made
                inside the optional Studio Settings drawer are stored locally in your
                browser&apos;s localStorage so the portfolio owner can preview updates
                immediately.
              </p>
              <p>
                <strong className="text-white">Client Footage &amp; Confidentiality:</strong>{' '}
                Raw project footage and brand assets shared during a commission are used solely
                to complete the agreed video project.
              </p>
              <p>
                For any privacy questions, contact{' '}
                <a
                  href={`mailto:${config.email}`}
                  className="text-[#B6FF00] hover:underline"
                >
                  {config.email}
                </a>
                .
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface NotFoundViewProps {
  onGoHome: () => void;
}

export function NotFoundView({ onGoHome }: NotFoundViewProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#050505] px-6 text-center">
      <p className="font-mono-tech text-xs tracking-[0.2em] text-[#B6FF00]">
        FRAME NOT FOUND
      </p>
      <h1 className="mt-4 font-display text-7xl sm:text-9xl font-extrabold tracking-tight text-white">
        404
      </h1>
      <p className="mt-4 max-w-md text-base text-[#A1A1AA]">
        This frame appears to have been left on the cutting room floor. Head back to the main
        portfolio timeline.
      </p>
      <button
        type="button"
        onClick={onGoHome}
        className="mt-8 inline-flex items-center gap-2 bg-[#B6FF00] px-6 py-3.5 text-xs font-semibold tracking-wider text-[#050505] hover:bg-[#c8ff3d]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>RETURN TO PORTFOLIO</span>
      </button>
    </div>
  );
}
