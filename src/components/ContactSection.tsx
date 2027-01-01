import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import type { SiteConfig } from '../config/portfolioConfig';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/media';

interface ContactSectionProps {
  config: SiteConfig;
}

interface InquiryFormState {
  fullName: string;
  email: string;
  whatsapp: string;
  projectType: string;
  budget: string;
  duration: string;
  deadline: string;
  referenceUrl: string;
  description: string;
}

const INITIAL_FORM: InquiryFormState = {
  fullName: '',
  email: '',
  whatsapp: '',
  projectType: 'Motion Graphics Video Editing',
  budget: '',
  duration: '',
  deadline: '',
  referenceUrl: '',
  description: '',
};

const PROJECT_TYPES = [
  'Motion Graphics Video Editing',
  'Gaming Video Editing',
  'Business and Corporate Video Editing',
  'Graphic Design and Animated Videos',
  'Social Media Reels and Shorts',
  'YouTube Video Editing',
  'Commercial and Promotional Videos',
  'Cinematic Video Editing',
  'Brand Advertisement Videos',
  'Advanced Visual Effects and Transitions',
];

export function ContactSection({ config }: ContactSectionProps) {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormState, string>>>({});
  const [preparing, setPreparing] = useState(false);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const directWaUrl = buildWhatsAppUrl(
    config.whatsappDigits,
    `Hello ${config.brandName}, I am interested in your video editing services. I would like to discuss my project.`
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof InquiryFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (preparedMessage) setPreparedMessage(null);
  };

  const validate = () => {
    const next: Partial<Record<keyof InquiryFormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      next.description = 'Please share at least a short description of your project (15+ characters).';
    }
    if (form.referenceUrl.trim()) {
      try {
        // Basic URL validation
        new URL(form.referenceUrl.trim());
      } catch {
        next.referenceUrl = 'Please enter a valid link starting with https://';
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setPreparing(true);
    const lines = [
      `Hello ${config.brandName}, I would like to inquire about a video editing project.`,
      '',
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      form.whatsapp.trim() ? `WhatsApp: ${form.whatsapp.trim()}` : '',
      `Project Type: ${form.projectType}`,
      form.budget.trim() ? `Estimated Budget: ${form.budget.trim()}` : '',
      form.duration.trim() ? `Video Duration: ${form.duration.trim()}` : '',
      form.deadline.trim() ? `Expected Deadline: ${form.deadline.trim()}` : '',
      form.referenceUrl.trim() ? `Reference Link: ${form.referenceUrl.trim()}` : '',
      '',
      `Project Description:`,
      form.description.trim(),
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

    // Brief tactile preparation feedback before showing transparent handoff panel
    window.setTimeout(() => {
      setPreparedMessage(lines.join('\n'));
      setPreparing(false);
    }, 280);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  const inputClass =
    'w-full border border-[#272727] bg-[#050505] px-4 py-3 text-sm text-white placeholder:text-[#A1A1AA]/55 transition-colors focus:border-[#B6FF00] focus:outline-none';

  return (
    <section
      id="contact"
      className="relative border-b border-[#272727] bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left Call to Action */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="mb-4 font-mono-tech text-xs tracking-[0.18em] text-[#B6FF00]">
                CONTACT
              </p>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.0] tracking-tight text-white [text-wrap:balance]">
                HAVE A PROJECT IN MIND?{' '}
                <span className="text-[#B6FF00]">LET&apos;S MAKE IT HAPPEN.</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#A1A1AA]">
                Whether you need a cinematic edit, engaging motion graphics, a gaming montage,
                or a professional business video, let&apos;s create something extraordinary
                together.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#B6FF00] px-6 py-4 text-xs font-semibold tracking-wider text-[#050505] transition-colors hover:bg-[#c8ff3d] whitespace-nowrap"
                >
                  <span>START A CONVERSATION</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={buildMailtoUrl(config.email, `Video Editing Inquiry — ${config.brandName}`)}
                  className="inline-flex items-center gap-2 border border-[#272727] bg-[#101010] px-6 py-4 text-xs font-semibold tracking-wider text-white transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00] whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>SEND AN EMAIL</span>
                </a>
              </div>
            </div>

            <div className="mt-12 space-y-5 border-t border-[#272727] pt-8">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#A1A1AA]">
                  WHATSAPP DIRECT
                </p>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block font-display text-xl sm:text-2xl font-bold text-white transition-colors hover:text-[#B6FF00]"
                >
                  {config.whatsappNumberDisplay}
                </a>
              </div>

              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#A1A1AA]">
                  EMAIL ADDRESS
                </p>
                <a
                  href={buildMailtoUrl(config.email)}
                  className="mt-1 inline-block break-all font-mono-tech text-sm sm:text-base text-white transition-colors hover:text-[#B6FF00]"
                >
                  {config.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#272727] bg-[#101010] p-6 sm:p-8 lg:p-10">
              <div className="mb-6 flex items-center justify-between border-b border-[#272727] pb-4">
                <h3 className="font-display text-xl font-bold text-white">
                  Project Inquiry Brief
                </h3>
                <span className="font-mono-tech text-[11px] text-[#A1A1AA]">
                  Direct to WhatsApp / Email
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="mb-1.5 block text-xs font-medium text-[#A1A1AA]">
                      Full Name <span className="text-[#B6FF00]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={inputClass}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-[#A1A1AA]">
                      Email Address <span className="text-[#B6FF00]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="whatsapp" className="mb-1.5 block text-xs font-medium text-[#A1A1AA]">
                      WhatsApp Number
                    </label>
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      value={form.whatsapp}
                      onChange={handleChange}
                      placeholder="+91 ..."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="projectType" className="mb-1.5 block text-xs font-medium text-[#A1A1AA]">
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#050505]">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="budget" className="mb-1.5 block text-xs font-medium text-[#A1A1AA]">
                      Estimated Budget
                    </label>
                    <input
                      id="budget"
                      name="budget"
                      type="text"
                      value={form.budget}
                      onChange={handleChange}
                      placeholder="e.g. Custom / TBD"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="duration" className="mb-1.5 block text-xs font-medium text-[#A1A1AA]">
                      Video Duration
                    </label>
                    <input
                      id="duration"
                      name="duration"
                      type="text"
                      value={form.duration}
                      onChange={handleChange}
                      placeholder="e.g. 60 sec, 10 min"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="deadline" className="mb-1.5 block text-xs font-medium text-[#A1A1AA]">
                      Expected Deadline
                    </label>
                    <input
                      id="deadline"
                      name="deadline"
                      type="text"
                      value={form.deadline}
                      onChange={handleChange}
                      placeholder="e.g. Within 7 days"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="referenceUrl" className="mb-1.5 block text-xs font-medium text-[#A1A1AA]">
                    Reference Video Link
                  </label>
                  <input
                    id="referenceUrl"
                    name="referenceUrl"
                    type="url"
                    value={form.referenceUrl}
                    onChange={handleChange}
                    placeholder="https://youtube.com/..."
                    className={inputClass}
                  />
                  {errors.referenceUrl && (
                    <p className="mt-1 text-xs text-red-400">{errors.referenceUrl}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="description" className="mb-1.5 block text-xs font-medium text-[#A1A1AA]">
                    Project Description <span className="text-[#B6FF00]">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Tell me about your footage, target audience, style inspiration, and delivery format..."
                    className={inputClass}
                  />
                  {errors.description && (
                    <p className="mt-1 text-xs text-red-400">{errors.description}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={preparing}
                  className="flex w-full items-center justify-center gap-2 bg-[#B6FF00] px-6 py-4 text-xs font-semibold tracking-wider text-[#050505] transition-colors hover:bg-[#c8ff3d] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{preparing ? 'PREPARING INQUIRY...' : 'SEND PROJECT INQUIRY ↗'}</span>
                </button>

                <p className="text-xs text-[#A1A1AA]/80 leading-relaxed">
                  No automated email server is connected on this static site—submitting validates
                  and formats your brief so you can review and send it directly via WhatsApp or
                  your email client.
                </p>
              </form>

              {/* Transparent Handoff Panel (Never fakes an email delivery confirmation) */}
              {preparedMessage && (
                <div className="mt-6 border border-[#B6FF00] bg-[#050505] p-5 sm:p-6">
                  <p className="font-mono-tech text-xs tracking-[0.14em] text-[#B6FF00]">
                    INQUIRY BRIEF READY TO SEND
                  </p>
                  <p className="mt-2 text-sm text-[#A1A1AA]">
                    Your message has been formatted below. Choose WhatsApp or Email to review
                    and send it directly to {config.brandName}:
                  </p>
                  <pre className="mt-4 max-h-48 overflow-auto whitespace-pre-wrap border border-[#272727] bg-[#101010] p-4 font-mono-tech text-xs leading-relaxed text-white/90">
                    {preparedMessage}
                  </pre>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(config.whatsappDigits, preparedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#B6FF00] px-5 py-3 text-xs font-semibold tracking-wider text-[#050505] hover:bg-[#c8ff3d]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>OPEN IN WHATSAPP</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={buildMailtoUrl(
                        config.email,
                        `Project Inquiry: ${form.projectType} — ${form.fullName}`,
                        preparedMessage
                      )}
                      className="inline-flex items-center gap-2 border border-[#272727] bg-[#101010] px-5 py-3 text-xs font-semibold tracking-wider text-white hover:border-[#B6FF00] hover:text-[#B6FF00]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>OPEN IN EMAIL APP</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 border border-[#272727] px-4 py-3 text-xs font-medium text-[#A1A1AA] hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#B6FF00]" />
                          <span className="text-[#B6FF00]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
