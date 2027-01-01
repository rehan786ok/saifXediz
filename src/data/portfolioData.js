/**
 * Saif_Xeditz — Editable Portfolio Data
 * -------------------------------------
 * Real YouTube video portfolio (exact priority order).
 * To update videos, change a `youtubeId` and `url` below.
 * Titles are pre-populated from YouTube oEmbed and refreshed automatically if available.
 */

export const siteConfig = {
  brandName: 'Saif_Xeditz',
  title: 'Saif_Xeditz | Professional Video Editor & Motion Designer',
  heroBanner: '/src/assets/images/hero_lizard_banner_1798817559057.jpg',
  heroBackground: '/src/assets/images/hero_jungle_bg.webp',
  heroLizardCutout: '/src/assets/images/hero_lizard_cutout.webp',
  heroBannerAlt:
    'Colourful turquoise gecko wearing a cyan, pink and purple baseball cap and editing headphones, holding a cinematic clapperboard in front of giant PORTFOLIO typography',
  introHeadingAccent: 'Visionary',
  introHeadingWhite: 'Video Editor',
  introBody:
    "Hi, I'm Saif_Xeditz, an independent video editor and motion graphics designer from India. I turn raw footage into engaging stories through precise cuts, creative motion graphics, cinematic colour grading and immersive sound design. From gaming montages to business commercials, I create videos built around your audience and your message.",
  whatsappNumber: '919136146818',
  whatsappDisplay: '+91 9136146818',
  whatsappBaseUrl: 'https://wa.me/919136146818',
  email: 'shaikhrehan913754@gmail.com',
  emailUrl: 'mailto:shaikhrehan913754@gmail.com',
  instagramUrl: 'https://www.instagram.com/saif_xeditz/',
  instagramHandle: '@saif_xeditz',
  location: 'India',
};

/**
 * VIDEO 01 — Featured Best Edit (highest priority, muted autoplay on scroll)
 */
export const featuredEdit = {
  id: 1,
  youtubeId: '8vNJsdycohs',
  url: 'https://youtu.be/8vNJsdycohs',
  title: "I Played Don't Swim 🏊 ( ROBLOX ) With Ishu 🔥",
  fallbackLabel: 'Featured Best Edit',
  channelName: 'Dushyant Kukreja Gaming',
  badge: '★ BEST EDIT',
  isFeatured: true,
};

/**
 * VIDEOS 02–06 — Exact priority order in "More Of My Work" (3 top row + 2 centered bottom row on desktop)
 */
export const moreVideos = [
  {
    id: 2,
    youtubeId: 'QCRBiF4ncRI',
    url: 'https://youtu.be/QCRBiF4ncRI',
    title:
      'Granny ka Christmas mode 😂🔥| indian family #shorts #indian #chaman #gameplay #gaming #granny #funny',
    fallbackLabel: 'Video Project 02',
    channelName: 'Chaman Gaming',
    badge: '',
    isFeatured: false,
  },
  {
    id: 3,
    youtubeId: 'lvSGWD4vzW8',
    url: 'https://youtu.be/lvSGWD4vzW8',
    title:
      'Sapua bhai ki bheek power 😂🔥| We r Loser #gaming #chaman #relatable #sherubhai #relatable #funny',
    fallbackLabel: 'Video Project 03',
    channelName: 'Chaman Gaming',
    badge: '',
    isFeatured: false,
  },
  {
    id: 4,
    youtubeId: 'yYkLdQCyZJs',
    url: 'https://youtu.be/yYkLdQCyZJs',
    title:
      'Playing Dont Splash on roblox 😂🔥| We r Loser #gaming #chaman #roblox #indian #relatable #horror',
    fallbackLabel: 'Video Project 04',
    channelName: 'Chaman Gaming',
    badge: '',
    isFeatured: false,
  },
  {
    id: 5,
    youtubeId: 'LAEtKIYT_Qw',
    url: 'https://youtu.be/LAEtKIYT_Qw',
    title:
      'Playing papa pizzaria in roblox 😂🔥| We r Loser #gaming #chaman #horror #roblox #funny #game',
    fallbackLabel: 'Video Project 05',
    channelName: 'Chaman Gaming',
    badge: '',
    isFeatured: false,
  },
  {
    id: 6,
    youtubeId: 'aB7prrNInI4',
    url: 'https://youtu.be/aB7prrNInI4',
    title: "I Spent 24 Hours in SHERU BHAI'S MANSION 🤑",
    fallbackLabel: 'Video Project 06',
    channelName: 'Dushyant Kukreja Gaming',
    badge: '',
    isFeatured: false,
  },
];

export const allVideos = [featuredEdit, ...moreVideos];

/**
 * Editable client slots (6 placeholders).
 * Set `visible: true` and fill in real client details to display them.
 * Empty/unfilled entries are automatically hidden in production.
 */
export const clients = [
  { id: 1, name: '', role: '', avatar: '', visible: false },
  { id: 2, name: '', role: '', avatar: '', visible: false },
  { id: 3, name: '', role: '', avatar: '', visible: false },
  { id: 4, name: '', role: '', avatar: '', visible: false },
  { id: 5, name: '', role: '', avatar: '', visible: false },
  { id: 6, name: '', role: '', avatar: '', visible: false },
];

/**
 * Social links.
 * Leave `url` empty ("") to hide an icon until your real profile URL is ready.
 */
export const socialLinks = [
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/saif_xeditz/' },
  { id: 'youtube', label: 'YouTube', url: '' },
  { id: 'whatsapp', label: 'WhatsApp', url: 'https://wa.me/919136146818' },
  { id: 'email', label: 'Email', url: 'mailto:shaikhrehan913754@gmail.com' },
  { id: 'linkedin', label: 'LinkedIn', url: '' },
];
