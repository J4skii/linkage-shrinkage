
export enum LinkType {
  STANDARD = 'STANDARD',
  SOCIAL = 'SOCIAL',
  EMAIL_COLLECTION = 'EMAIL_COLLECTION',
  MUSIC = 'MUSIC',
  VIDEO = 'VIDEO',
  CALENDLY = 'CALENDLY',
  PAYMENT = 'PAYMENT',
  PRODUCT = 'PRODUCT',
  EMBED = 'EMBED'
}

export enum ButtonStyle {
  SQUARE = 'SQUARE',
  ROUNDED = 'ROUNDED',
  PILL = 'PILL',
  SOFT = 'SOFT'
}

export enum AnimationEffect {
  NONE = 'NONE',
  BOUNCE = 'BOUNCE',
  PULSE = 'PULSE',
  GLOW = 'GLOW'
}

export interface ColorScent {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  mood: 'Warm' | 'Cool' | 'Vibrant' | 'Pastel' | 'Monochrome';
}

export interface LinkItem {
  id: string;
  type: LinkType;
  title: string;
  url: string;
  icon?: string;
  active: boolean;
  thumbnail?: string;
  isScheduled?: boolean;
  scheduleDate?: string;
  config?: any;
}

export interface UserProfile {
  username: string;
  displayName: string;
  bio: string;
  profileImage: string;
  links: LinkItem[];
  theme: ColorScent;
  buttonStyle: ButtonStyle;
  animation: AnimationEffect;
  font: string;
  seo: {
    title: string;
    description: string;
    showBranding: boolean;
  };
}

export interface AnalyticsData {
  clicks: number;
  views: number;
  ctr: number;
  geoData: { name: string; value: number }[];
  timelineData: { date: string; clicks: number; views: number }[];
  sourceData: { name: string; value: number }[];
}
