
import { ColorScent, ButtonStyle, AnimationEffect, LinkType, UserProfile } from './types';

export const SCENT_PROFILES: ColorScent[] = [
  {
    id: 'scent-1',
    name: 'Midnight Lavender',
    primary: '#6366f1',
    secondary: '#a855f7',
    accent: '#f472b6',
    background: '#0f172a',
    text: '#f8fafc',
    mood: 'Cool'
  },
  {
    id: 'scent-2',
    name: 'Citrus Punch',
    primary: '#f59e0b',
    secondary: '#ef4444',
    accent: '#fbbf24',
    background: '#fff7ed',
    text: '#451a03',
    mood: 'Warm'
  },
  {
    id: 'scent-3',
    name: 'Misty Forest',
    primary: '#10b981',
    secondary: '#064e3b',
    accent: '#34d399',
    background: '#f0fdf4',
    text: '#064e3b',
    mood: 'Cool'
  },
  {
    id: 'scent-4',
    name: 'Bubblegum Pop',
    primary: '#f472b6',
    secondary: '#ec4899',
    accent: '#fbcfe8',
    background: '#fdf2f8',
    text: '#831843',
    mood: 'Pastel'
  },
  {
    id: 'scent-5',
    name: 'Cyberpunk',
    primary: '#06b6d4',
    secondary: '#7c3aed',
    accent: '#f43f5e',
    background: '#020617',
    text: '#ffffff',
    mood: 'Vibrant'
  }
];

export const INITIAL_PROFILE: UserProfile = {
  username: 'jaden_dev',
  displayName: 'Jaden Praeto',
  bio: 'Fullstack Engineer & Digital Creator 🚀 Building the future of link management.',
  profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop',
  links: [
    {
      id: '1',
      type: LinkType.VIDEO,
      title: 'Watch My New Video',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      active: true
    },
    {
      id: '2',
      type: LinkType.SOCIAL,
      title: 'Instagram',
      url: 'https://instagram.com/praeto',
      active: true,
      config: { platform: 'instagram' }
    },
    {
      id: '3',
      type: LinkType.CALENDLY,
      title: 'Book a Strategy Call',
      url: 'https://calendly.com',
      active: true,
    }
  ],
  theme: SCENT_PROFILES[0],
  buttonStyle: ButtonStyle.ROUNDED,
  animation: AnimationEffect.NONE,
  font: 'Inter',
  seo: {
    title: 'Jaden Praeto | My Links',
    description: 'Check out my latest work, socials and more!',
    showBranding: true
  }
};

export const ANALYTICS_MOCK = {
  clicks: 1240,
  views: 5600,
  ctr: 22.1,
  geoData: [
    { name: 'USA', value: 400 },
    { name: 'UK', value: 300 },
    { name: 'India', value: 300 },
    { name: 'Germany', value: 200 },
  ],
  timelineData: [
    { date: 'Mon', clicks: 120, views: 500 },
    { date: 'Tue', clicks: 140, views: 520 },
    { date: 'Wed', clicks: 110, views: 480 },
    { date: 'Thu', clicks: 160, views: 600 },
    { date: 'Fri', clicks: 180, views: 650 },
    { date: 'Sat', clicks: 150, views: 550 },
    { date: 'Sun', clicks: 130, views: 510 },
  ],
  sourceData: [
    { name: 'Instagram', value: 500 },
    { name: 'TikTok', value: 400 },
    { name: 'Direct', value: 200 },
    { name: 'X', value: 140 },
  ]
};
