export interface YouTubeVideoItem {
  id: number;
  youtubeId: string;
  url: string;
  title: string;
  fallbackLabel: string;
  channelName?: string;
  badge?: string;
  isFeatured: boolean;
}

export interface ClientProfile {
  id: number;
  name: string;
  role: string;
  avatar: string;
  visible: boolean;
}

export interface SocialLinkItem {
  id: 'instagram' | 'youtube' | 'whatsapp' | 'email' | 'linkedin';
  label: string;
  url: string;
}

export interface SiteConfig {
  brandName: string;
  title: string;
  heroBanner: string;
  heroBackground: string;
  heroLizardCutout: string;
  heroBannerAlt: string;
  introHeadingAccent: string;
  introHeadingWhite: string;
  introBody: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappBaseUrl: string;
  email: string;
  emailUrl: string;
  instagramUrl: string;
  instagramHandle: string;
  location: string;
}

export declare const siteConfig: SiteConfig;
export declare const featuredEdit: YouTubeVideoItem;
export declare const moreVideos: YouTubeVideoItem[];
export declare const allVideos: YouTubeVideoItem[];
export declare const clients: ClientProfile[];
export declare const socialLinks: SocialLinkItem[];
