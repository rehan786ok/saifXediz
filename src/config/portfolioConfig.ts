export type ProjectCategory =
  | 'Motion Graphics'
  | 'Gaming'
  | 'Business'
  | 'Graphics Animation'
  | 'Reels & Shorts'
  | 'Cinematic';

export type AspectVariant = 'landscape' | 'portrait' | 'square' | 'wide';

export type CanvasTheme =
  | 'motion-prism'
  | 'gaming-pulse'
  | 'business-grid'
  | 'kinetic-type'
  | 'reels-vertical'
  | 'cinematic-bars'
  | 'infographic-flow'
  | 'youtube-doc';

export interface SoftwareSkill {
  id: string;
  name: string;
  shortCode: string;
  role: string;
  confirmed: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconKey:
    | 'motion'
    | 'gaming'
    | 'business'
    | 'graphics'
    | 'reels'
    | 'cinematic';
  previewTheme: CanvasTheme;
  whatsappMessage: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  duration: string;
  description: string;
  tools: string[];
  thumbnail?: string;
  canvasTheme: CanvasTheme;
  aspect: AspectVariant;
  /** Supports YouTube URL, Vimeo URL, or direct MP4 URL. Leave empty to use interactive motion demo preview. */
  videoUrl: string;
  /** Clear flag distinguishing sample demonstrations from genuine client work. */
  isSample: boolean;
  /** Optional authentic client/project credit when isSample is false. */
  credit?: string;
  year: string;
}

export interface ProcessStep {
  number: string;
  label: string;
  title: string;
  description: string;
  timecode: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  category: string;
  feedback: string;
  rating: number;
  photoUrl?: string;
}

export interface PricingTier {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  deliverables: string[];
  whatsappService: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialLinks {
  instagram: string;
  youtube: string;
  behance: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  profession: string;
  heroLabel: string;
  heroImage: string;
  aboutImage: string;
  whatsappNumberDisplay: string;
  whatsappDigits: string;
  email: string;
  showStats: boolean;
  stats: StatItem[];
  showTestimonials: boolean;
  testimonials: TestimonialItem[];
  showUnconfirmedInPreview: boolean;
  softwareSkills: SoftwareSkill[];
  services: ServiceItem[];
  projects: PortfolioProject[];
  process: ProcessStep[];
  qualities: string[];
  pricingTiers: PricingTier[];
  faqs: FaqItem[];
  socials: SocialLinks;
}

export const PORTFOLIO_CATEGORIES: Array<'All Projects' | ProjectCategory> = [
  'All Projects',
  'Motion Graphics',
  'Gaming',
  'Business',
  'Graphics Animation',
  'Reels & Shorts',
  'Cinematic',
];

export const MARQUEE_ITEMS = [
  'MOTION GRAPHICS',
  'GAMING EDITS',
  'BUSINESS VIDEOS',
  'CINEMATIC EDITING',
  'VISUAL EFFECTS',
  'YOUTUBE EDITING',
  'SOCIAL MEDIA REELS',
  'BRAND COMMERCIALS',
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: 'Saif_Xeditz',
  tagline: 'EDITING VISIONS INTO REALITY.',
  profession: 'Independent Professional Video Editor and Motion Graphics Designer',
  heroLabel: 'INDEPENDENT VIDEO EDITOR & MOTION DESIGNER',
  heroImage: '/src/assets/images/hero_showreel_frame_1798806825550.jpg',
  aboutImage: '/src/assets/images/about_editor_studio_1798806825597.jpg',
  whatsappNumberDisplay: '+91 9136146818',
  whatsappDigits: '919136146818',
  email: 'SHAIKHREHAN913754@GMAIL.COM',

  // Kept hidden publicly until verified real metrics are added by the owner.
  showStats: false,
  stats: [
    { id: 'projects', label: 'Projects Completed', value: '' },
    { id: 'clients', label: 'Happy Clients', value: '' },
    { id: 'experience', label: 'Years of Experience', value: '' },
    { id: 'videos', label: 'Videos Edited', value: '' },
  ],

  // Kept hidden publicly until genuine client testimonials are added by the owner.
  showTestimonials: false,
  testimonials: [],

  showUnconfirmedInPreview: true,
  softwareSkills: [
    { id: 'ae', name: 'Adobe After Effects', shortCode: 'Ae', role: 'Motion Graphics & VFX', confirmed: true },
    { id: 'pr', name: 'Adobe Premiere Pro', shortCode: 'Pr', role: 'Narrative & Commercial Cuts', confirmed: true },
    { id: 'ps', name: 'Adobe Photoshop', shortCode: 'Ps', role: 'Thumbnails & Compositing', confirmed: true },
    { id: 'dr', name: 'DaVinci Resolve', shortCode: 'Dr', role: 'Color Grading & Finishing', confirmed: false },
    { id: 'ai', name: 'Adobe Illustrator', shortCode: 'Ai', role: 'Vector Assets & Logos', confirmed: false },
    { id: 'cc', name: 'CapCut', shortCode: 'Cc', role: 'Fast Social Workflows', confirmed: false },
  ],

  services: [
    {
      id: 'motion-graphics',
      number: '01.',
      title: 'Motion Graphics',
      description:
        'Bring your ideas to life with dynamic typography, smooth animations, explainer videos, logo animation, and visually engaging motion design.',
      iconKey: 'motion',
      previewTheme: 'motion-prism',
      whatsappMessage:
        'Hello Saif_Xeditz, I would like to discuss a Motion Graphics project.',
    },
    {
      id: 'gaming-editing',
      number: '02.',
      title: 'Gaming Video Editing',
      description:
        'High-energy gaming montages, perfectly timed transitions, speed ramps, cinematic effects, and impactful visual storytelling.',
      iconKey: 'gaming',
      previewTheme: 'gaming-pulse',
      whatsappMessage:
        'Hello Saif_Xeditz, I would like to discuss a Gaming Video Editing project.',
    },
    {
      id: 'business-editing',
      number: '03.',
      title: 'Business Video Editing',
      description:
        'Professional corporate videos, product promotions, business advertisements, brand presentations, and marketing content.',
      iconKey: 'business',
      previewTheme: 'business-grid',
      whatsappMessage:
        'Hello Saif_Xeditz, I would like to discuss a Business or Commercial Video project.',
    },
    {
      id: 'graphics-animation',
      number: '04.',
      title: 'Graphics & Animated Videos',
      description:
        'Creative graphic animations, animated infographics, product showcases, and visually compelling digital content.',
      iconKey: 'graphics',
      previewTheme: 'infographic-flow',
      whatsappMessage:
        'Hello Saif_Xeditz, I would like to discuss a Graphics & Animated Video project.',
    },
    {
      id: 'social-editing',
      number: '05.',
      title: 'Social Media Editing',
      description:
        'Attention-grabbing Instagram Reels, YouTube Shorts, and vertical videos designed for modern social media audiences.',
      iconKey: 'reels',
      previewTheme: 'reels-vertical',
      whatsappMessage:
        'Hello Saif_Xeditz, I would like to discuss Social Media Reels & Shorts editing.',
    },
    {
      id: 'cinematic-youtube',
      number: '06.',
      title: 'Cinematic & YouTube Editing',
      description:
        'Professional long-form editing, cinematic storytelling, color grading, sound design, and engaging YouTube content.',
      iconKey: 'cinematic',
      previewTheme: 'cinematic-bars',
      whatsappMessage:
        'Hello Saif_Xeditz, I would like to discuss a Cinematic or YouTube Video Editing project.',
    },
  ],

  projects: [
    {
      id: 'demo-obsidian-prism',
      title: 'Prism Kinetic Title Sequence',
      category: 'Motion Graphics',
      duration: '00:48',
      description:
        'Sample motion design showcase demonstrating 3D glass lighting concepts, precision easing curves, and razor-sharp editorial typography transitions.',
      tools: ['After Effects', 'Photoshop'],
      thumbnail: '/src/assets/images/portfolio_motion_graphics_1798806826487.jpg',
      canvasTheme: 'motion-prism',
      aspect: 'wide',
      videoUrl: '',
      isSample: true,
      year: '2026',
    },
    {
      id: 'demo-midnight-coupe',
      title: 'Nocturne Brutalist Film Grade',
      category: 'Cinematic',
      duration: '01:32',
      description:
        'Atmospheric night sequence highlighting teal-and-amber color separation, film grain discipline, sound-driven pacing, and 2.39:1 widescreen framing.',
      tools: ['Premiere Pro', 'DaVinci Resolve'],
      thumbnail: '/src/assets/images/portfolio_cinematic_film_1798806826704.jpg',
      canvasTheme: 'cinematic-bars',
      aspect: 'landscape',
      videoUrl: '',
      isSample: true,
      year: '2026',
    },
    {
      id: 'demo-vertical-pulse',
      title: 'High-Retention Vertical Reel Cut',
      category: 'Reels & Shorts',
      duration: '00:34',
      description:
        'Fast-paced 9:16 social format study featuring beat-locked speed ramps, bold kinetic caption hierarchy, and thumb-stopping opening frames.',
      tools: ['Premiere Pro', 'After Effects'],
      canvasTheme: 'reels-vertical',
      aspect: 'portrait',
      videoUrl: '',
      isSample: true,
      year: '2026',
    },
    {
      id: 'demo-apex-montage',
      title: 'Arena Velocity Montage Concept',
      category: 'Gaming',
      duration: '01:14',
      description:
        'Competitive esports montage structure with seamless velocity curves, impact sync flashes, atmospheric sound layering, and depth transitions.',
      tools: ['After Effects', 'Premiere Pro'],
      thumbnail: '/src/assets/images/portfolio_gaming_montage_1798806826834.jpg',
      canvasTheme: 'gaming-pulse',
      aspect: 'landscape',
      videoUrl: '',
      isSample: true,
      year: '2026',
    },
    {
      id: 'demo-chronograph-spot',
      title: 'Obsidian Chronograph Product Spot',
      category: 'Business',
      duration: '00:45',
      description:
        'Luxury commercial edit concept designed for high-end product launches, balancing restrained dark studio lighting with clean macro rhythm.',
      tools: ['Premiere Pro', 'After Effects'],
      thumbnail: '/src/assets/images/portfolio_commercial_brand_1798806827338.jpg',
      canvasTheme: 'business-grid',
      aspect: 'square',
      videoUrl: '',
      isSample: true,
      year: '2026',
    },
    {
      id: 'demo-kinetic-manifesto',
      title: 'Editorial Kinetic Type Reel',
      category: 'Graphics Animation',
      duration: '00:52',
      description:
        'Typography-led animation piece exploring modular Swiss grid timing, crisp mask wipes, and minimal acoustic beat synchronization.',
      tools: ['After Effects', 'Illustrator'],
      canvasTheme: 'kinetic-type',
      aspect: 'square',
      videoUrl: '',
      isSample: true,
      year: '2026',
    },
    {
      id: 'demo-data-story',
      title: 'Animated Explainer Graphics Flow',
      category: 'Graphics Animation',
      duration: '01:18',
      description:
        'Modular infographic motion system crafted for corporate storytelling, SaaS launches, and clear visual data communication.',
      tools: ['After Effects', 'Illustrator'],
      canvasTheme: 'infographic-flow',
      aspect: 'landscape',
      videoUrl: '',
      isSample: true,
      year: '2026',
    },
    {
      id: 'demo-youtube-doc',
      title: 'Long-Form Documentary Cutdown',
      category: 'Cinematic',
      duration: '02:06',
      description:
        'Narrative YouTube essay pacing template showcasing chapter transitions, clean archival framing, lower-thirds, and layered sound design.',
      tools: ['Premiere Pro', 'Photoshop'],
      canvasTheme: 'youtube-doc',
      aspect: 'landscape',
      videoUrl: '',
      isSample: true,
      year: '2026',
    },
  ],

  process: [
    {
      number: '01',
      label: 'STEP 01',
      title: 'Discussion',
      description:
        'We discuss your vision, audience, requirements, references, and project goals.',
      timecode: '00:00:00:00',
    },
    {
      number: '02',
      label: 'STEP 02',
      title: 'Footage & Planning',
      description:
        'You share your footage and assets while I develop the creative direction.',
      timecode: '00:01:14:08',
    },
    {
      number: '03',
      label: 'STEP 03',
      title: 'Editing & Motion Design',
      description:
        'I bring your project to life through editing, motion graphics, effects, color grading, and sound design.',
      timecode: '00:03:42:19',
    },
    {
      number: '04',
      label: 'STEP 04',
      title: 'Review & Revisions',
      description:
        'You review the project and share feedback so I can refine the final result.',
      timecode: '00:05:18:04',
    },
    {
      number: '05',
      label: 'STEP 05',
      title: 'Final Delivery',
      description:
        'Receive your professionally edited video in the agreed format, resolution, and aspect ratio.',
      timecode: '00:06:00:00',
    },
  ],

  qualities: [
    'Creative Storytelling',
    'Professional Editing Quality',
    'Attention to Detail',
    'Customized Editing Styles',
    'Direct Communication',
    'Platform-Specific Optimization',
    'Professional Color Grading',
    'Creative Motion Graphics',
    'Clear Project Timelines',
    'High-Resolution Delivery',
  ],

  pricingTiers: [
    {
      id: 'tier-social',
      number: '01.',
      title: 'Social Media Editing',
      subtitle: 'For Reels, Shorts, and short-form content.',
      deliverables: [
        '9:16 vertical platform pacing',
        'Dynamic captions & hook framing',
        'Beat-synced cuts & sound polish',
        'Ready-to-post HD / 4K export',
      ],
      whatsappService: 'Social Media Editing (Reels & Shorts)',
    },
    {
      id: 'tier-pro',
      number: '02.',
      title: 'Professional Editing',
      subtitle: 'For YouTube videos, gaming videos, and business content.',
      deliverables: [
        'Full narrative or montage structure',
        'Speed ramps, transitions & grading',
        'Sound design & balanced audio mix',
        'Tailored pacing for audience retention',
      ],
      whatsappService: 'Professional Editing (YouTube, Gaming & Business)',
      featured: true,
    },
    {
      id: 'tier-motion',
      number: '03.',
      title: 'Premium Motion Design',
      subtitle: 'For advanced motion graphics, advertisements, and custom animated videos.',
      deliverables: [
        'Bespoke kinetic typography & graphics',
        'Custom VFX, compositing & logo animation',
        'Brand-aligned visual direction',
        'Multi-format commercial deliverables',
      ],
      whatsappService: 'Premium Motion Design & Commercial Ads',
    },
  ],

  faqs: [
    {
      question: 'What types of videos do you edit?',
      answer:
        'I edit motion graphics videos, animated graphic explainers, gaming montages, business and corporate videos, product commercials, Instagram Reels, YouTube Shorts, long-form YouTube videos, and cinematic films.',
    },
    {
      question: 'How much does video editing cost?',
      answer:
        'Every project is priced as a custom quote based on raw footage length, desired final duration, motion graphics or VFX complexity, revision scope, and turnaround timeline. I confirm the full quote clearly before work begins.',
    },
    {
      question: 'How long does a project take?',
      answer:
        'Turnaround depends on the length and creative complexity of the edit. Short-form Reels and Shorts typically move faster than multi-minute motion graphics or cinematic YouTube edits. A realistic delivery schedule is agreed upon upfront.',
    },
    {
      question: 'Can you edit Instagram Reels and YouTube Shorts?',
      answer:
        'Yes. I specialize in vertical short-form edits formatted for Instagram Reels, YouTube Shorts, and social campaigns—combining sharp hooks, readable kinetic captions, clean transitions, and sound design.',
    },
    {
      question: 'Do you provide motion graphics?',
      answer:
        'Yes. Motion graphics are a core part of my work, including kinetic typography, animated infographics, custom transitions, logo reveals, lower-thirds, and visual effects tailored to your brand identity.',
    },
    {
      question: 'How can I share my raw footage?',
      answer:
        'Once we align on your project details, you can share raw clips, music preferences, brand assets, and references via Google Drive, WeTransfer, Dropbox, or any cloud storage link you prefer.',
    },
    {
      question: 'Can I request revisions?',
      answer:
        'Yes. Every project includes a structured review and revision phase so you can leave timestamped notes and fine-tune pacing, captions, color, or graphics. Revision terms are confirmed clearly before starting.',
    },
    {
      question: 'Do you work with international clients?',
      answer:
        'Yes. I collaborate remotely with creators, agencies, and businesses worldwide across different time zones, communicating directly through WhatsApp and email.',
    },
    {
      question: 'How can I start a project?',
      answer:
        'Send me a quick message on WhatsApp or submit the project inquiry form below with your video type, approximate duration, reference links, and target deadline. I will reply directly to discuss the creative direction and custom quote.',
    },
  ],

  // Social icons remain hidden until genuine profile URLs are provided.
  socials: {
    instagram: '',
    youtube: '',
    behance: '',
  },
};
