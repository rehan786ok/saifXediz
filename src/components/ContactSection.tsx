import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Youtube,
  ExternalLink,
} from 'lucide-react';
import { socialLinks, type SocialLinkItem } from '../data/portfolioData';
import { buildWhatsAppUrl } from '../utils/videoHelpers';

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  switch (id) {
    case 'instagram':
      return <Instagram size={22} />;
    case 'youtube':
      return <Youtube size={22} />;
    case 'whatsapp':
      return <MessageCircle size={22} />;
    case 'email':
      return <Mail size={22} />;
    case 'linkedin':
      return <Linkedin size={22} />;
  }
}

export default function ContactSection() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const activeSocials = socialLinks.filter((item) => item.url.trim().length > 0);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: { name?: string; message?: string } = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!message.trim()) {
      nextErrors.message = 'Please tell me about your video project.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setReadyUrl(null);
      return;
    }

    setErrors({});
    const whatsappUrl = buildWhatsAppUrl(name, message);
    setReadyUrl(whatsappUrl);

    // Open WhatsApp cleanly in a new tab using a temporary anchor (popup/iframe safe)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="w-full scroll-mt-[70px] bg-[#0A0A23] px-4 pb-16 pt-16 md:px-[30px] md:pb-20 md:pt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-[750px] text-center lg:w-[60%]"
      >
        <h2 className="text-gradient-brand text-[clamp(28px,3.6vw,32px)] font-bold leading-[1.25]">
          Contact
        </h2>

        <p className="mx-auto mt-3 max-w-[540px] text-[15px] font-normal leading-[1.6] text-[#D1D1DC] md:text-[16px]">
          Have a video in mind? Tell me about your project, your creative vision
          and your deadline. Let&apos;s create something worth watching.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-10 flex flex-col gap-5 text-left">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-[14px] font-medium text-white"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Enter your name"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              className={`h-[45px] w-full rounded-[10px] border bg-[#141438] px-4 text-[15px] text-white placeholder-[#D1D1DC]/50 transition-colors duration-200 focus:border-[#FF00C8] focus:outline-none ${
                errors.name ? 'border-[#FF0099]' : 'border-white/15'
              }`}
            />
            {errors.name && (
              <p role="alert" className="mt-1.5 text-[13px] text-[#FF00C8]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-[14px] font-medium text-white"
            >
              Your Message
            </label>
            <textarea
              id="contact-message"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              placeholder="Tell me about your video project, requirements and deadline..."
              aria-invalid={Boolean(errors.message)}
              className={`h-[130px] w-full resize-y rounded-[10px] border bg-[#141438] px-4 py-3 text-[15px] leading-[1.55] text-white placeholder-[#D1D1DC]/50 transition-colors duration-200 focus:border-[#FF00C8] focus:outline-none ${
                errors.message ? 'border-[#FF0099]' : 'border-white/15'
              }`}
            />
            {errors.message && (
              <p role="alert" className="mt-1.5 text-[13px] text-[#FF00C8]">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="bg-gradient-cta mt-1 h-[48px] w-full cursor-pointer rounded-[12px] text-[16px] font-semibold text-white hover:scale-[1.012] hover:shadow-[0_12px_30px_-8px_rgba(255,0,153,0.58)] active:scale-[0.99]"
          >
            Send Message On WhatsApp
          </button>

          {readyUrl && (
            <p className="text-center text-[13px] text-[#D1D1DC]">
              Your message is ready for WhatsApp.{' '}
              <a
                href={readyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#FF00C8] underline underline-offset-4 hover:text-white"
              >
                Open WhatsApp Chat
                <ExternalLink size={13} />
              </a>
            </p>
          )}
        </form>

        {/* Section 13: Connect With Me social icons */}
        {activeSocials.length > 0 && (
          <div className="mt-14">
            <h3 className="text-[18px] font-semibold text-white">Connect With Me</h3>
            <div className="mt-5 flex items-center justify-center gap-5">
              {activeSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target={social.id === 'email' ? undefined : '_blank'}
                  rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF00C8]/20 hover:text-[#FF00C8]"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
