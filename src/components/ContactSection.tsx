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

    window.setTimeout(() => {
      setPreparedMessage(lines.join('\n'));
      setPreparing(false);
    }, 260);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const inputClass =
    'w-full rounded-lg border border-[#E6E0F5] bg-[#FAF8FF] px-4 py-3 text-sm text-[#110E1B] placeholder:text-[#524B68]/60 transition-colors focus:border-[#7C3AED] focus:bg-white focus:outline-none';

  return (
    <section
      id="contact"
      className="relative border-b border-[#E6E0F5] bg-gradient-to-b from-[#FAF8FF] to-[#F1EAFF] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="mb-4 font-mono-tech text-xs font-medium tracking-[0.18em] text-[#7C3AED]">
                CONTACT
              </p>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.0] tracking-tight text-[#110E1B] [text-wrap:balance]">
                HAVE A PROJECT IN MIND?{' '}
                <span className="bg-gradient-to-r from-[#5B21B6] via-[#7C3AED] to-[#A855F7] bg-clip-text text-transparent">
                  LET&apos;S MAKE IT HAPPEN.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#524B68]">
                Whether you need a cinematic edit, engaging motion graphics, a gaming montage,
                or a professional business video, let&apos;s create something extraordinary
                together.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-6 py-4 text-xs font-semibold tracking-wider text-white shadow-[0_12px_28px_-10px_rgba(124,58,237,0.7)] transition-colors hover:bg-[#6D28D9] whitespace-nowrap"
                >
                  <span>START A CONVERSATION</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={buildMailtoUrl(config.email, `Video Editing Inquiry — ${config.brandName}`)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D8CCF5] bg-white px-6 py-4 text-xs font-semibold tracking-wider text-[#110E1B] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED] whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>SEND AN EMAIL</span>
                </a>
              </div>
            </div>

            <div className="mt-12 space-y-5 border-t border-[#D8CCF5] pt-8">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#524B68]">
                  WHATSAPP DIRECT
                </p>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block font-display text-xl sm:text-2xl font-bold text-[#110E1B] transition-colors hover:text-[#7C3AED]"
                >
                  {config.whatsappNumberDisplay}
                </a>
              </div>

              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#524B68]">
                  EMAIL ADDRESS
                </p>
                <a
                  href={buildMailtoUrl(config.email)}
                  className="mt-1 inline-block break-all font-mono-tech text-sm sm:text-base text-[#110E1B] transition-colors hover:text-[#7C3AED]"
                >
                  {config.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E6E0F5] bg-white p-6 shadow-studio sm:p-8 lg:p-10">
              <div className="mb-6 flex items-center justify-between border-b border-[#E6E0F5] pb-4">
                <h3 className="font-display text-xl font-bold text-[#110E1B]">
                  Project Inquiry Brief
                </h3>
                <span className="font-mono-tech text-[11px] text-[#7C3AED]">
                  Direct to WhatsApp / Email
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="mb-1.5 block text-xs font-medium text-[#524B68]">
                      Full Name <span className="text-[#7C3AED]">*</span>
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
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-[#524B68]">
                      Email Address <span className="text-[#7C3AED]">*</span>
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
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="whatsapp" className="mb-1.5 block text-xs font-medium text-[#524B68]">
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
                    <label htmlFor="projectType" className="mb-1.5 block text-xs font-medium text-[#524B68]">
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
                        <option key={type} value={type} className="bg-white">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="budget" className="mb-1.5 block text-xs font-medium text-[#524B68]">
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
                    <label htmlFor="duration" className="mb-1.5 block text-xs font-medium text-[#524B68]">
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
                    <label htmlFor="deadline" className="mb-1.5 block text-xs font-medium text-[#524B68]">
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
                  <label htmlFor="referenceUrl" className="mb-1.5 block text-xs font-medium text-[#524B68]">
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
                    <p className="mt-1 text-xs text-red-600">{errors.referenceUrl}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="description" className="mb-1.5 block text-xs font-medium text-[#524B68]">
                    Project Description <span className="text-[#7C3AED]">*</span>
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
                    <p className="mt-1 text-xs text-red-600">{errors.description}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={preparing}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#7C3AED] px-6 py-4 text-xs font-semibold tracking-wider text-white shadow-[0_12px_28px_-12px_rgba(124,58,237,0.7)] transition-colors hover:bg-[#6D28D9] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{preparing ? 'PREPARING INQUIRY...' : 'SEND PROJECT INQUIRY ↗'}</span>
                </button>

                <p className="text-xs text-[#524B68]/85 leading-relaxed">
                  No automated email server is connected on this static site—submitting validates
                  and formats your brief so you can review and send it directly via WhatsApp or
                  your email client.
                </p>
              </form>

              {preparedMessage && (
                <div className="mt-6 rounded-xl border border-[#7C3AED] bg-[#FAF8FF] p-5 sm:p-6">
                  <p className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#7C3AED]">
                    INQUIRY BRIEF READY TO SEND
                  </p>
                  <p className="mt-2 text-sm text-[#524B68]">
                    Your message has been formatted below. Choose WhatsApp or Email to review
                    and send it directly to {config.brandName}:
                  </p>
                  <pre className="mt-4 max-h-48 overflow-auto whitespace-pre-wrap rounded-lg border border-[#E6E0F5] bg-white p-4 font-mono-tech text-xs leading-relaxed text-[#110E1B]">
                    {preparedMessage}
                  </pre>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(config.whatsappDigits, preparedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-5 py-3 text-xs font-semibold tracking-wider text-white hover:bg-[#6D28D9]"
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
                      className="inline-flex items-center gap-2 rounded-lg border border-[#D8CCF5] bg-white px-5 py-3 text-xs font-semibold tracking-wider text-[#110E1B] hover:border-[#7C3AED] hover:text-[#7C3AED]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>OPEN IN EMAIL APP</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#E6E0F5] bg-white px-4 py-3 text-xs font-medium text-[#524B68] hover:text-[#110E1B]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#7C3AED]" />
                          <span className="text-[#7C3AED]">Copied</span>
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
