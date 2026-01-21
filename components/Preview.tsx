
import React, { useState } from 'react';
import { UserProfile, ButtonStyle, AnimationEffect, LinkType, LinkItem } from '../types';
import { api } from '../services/api';
import { 
  Instagram, Youtube, Twitter, Facebook, Globe, ShoppingBag, 
  Music, Mail, Calendar, CreditCard, Phone, MessageCircle, Linkedin, 
  MapPin, FileText, ExternalLink, ChevronRight, Globe2, PlayCircle, Heart, Tag
} from 'lucide-react';

interface PreviewProps {
  profile: UserProfile;
  isPublic?: boolean;
}

const Preview: React.FC<PreviewProps> = ({ profile, isPublic = false }) => {
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { theme, font, buttonStyle, animation } = profile;

  const handleLinkAction = async (link: LinkItem) => {
    // Analytics tracking (id might be a UUID from DB or local string)
    if (isPublic) {
      api.trackClick(link.id, (profile as any).id || profile.username);
    }

    if (link.type === LinkType.PAYMENT) {
      const data = await api.createStripeCheckout({ 
        amount: link.config?.amount || 5, 
        title: link.title 
      });
      if (data.url) window.location.href = data.url;
      return;
    }

    if (link.type === LinkType.VIDEO) {
      // Logic for inline video expansion could go here, for now just open link
      window.open(link.url, '_blank');
      return;
    }

    window.open(link.url, '_blank');
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await api.subscribeToNewsletter(subscriberEmail);
    setSubmitting(false);
    setSubscriberEmail('');
    alert('Subscribed successfully!');
  };

  const getButtonClass = () => {
    switch (buttonStyle) {
      case ButtonStyle.SQUARE: return 'rounded-none';
      case ButtonStyle.ROUNDED: return 'rounded-xl';
      case ButtonStyle.PILL: return 'rounded-full';
      case ButtonStyle.SOFT: return 'rounded-2xl';
      default: return 'rounded-xl';
    }
  };

  const renderCard = (link: LinkItem) => {
    if (link.type === LinkType.EMAIL_COLLECTION) {
      return (
        <form key={link.id} onSubmit={handleSubscribe} className="w-full space-y-2 mb-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
          <p className="text-xs font-bold uppercase tracking-widest opacity-60 text-center mb-2">{link.title}</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email"
              className="flex-1 bg-white/20 border-none rounded-lg px-3 py-2 text-xs text-white placeholder:text-white/40 focus:ring-1 focus:ring-white/50 outline-none"
              value={subscriberEmail}
              onChange={(e) => setSubscriberEmail(e.target.value)}
              required
            />
            <button 
              disabled={submitting}
              className="bg-white text-indigo-900 px-4 py-2 rounded-lg text-xs font-black uppercase hover:bg-opacity-90 transition-all disabled:opacity-50"
            >
              {submitting ? '...' : 'Join'}
            </button>
          </div>
        </form>
      );
    }

    if (link.type === LinkType.PRODUCT) {
      return (
        <button
          key={link.id}
          onClick={() => handleLinkAction(link)}
          className={`w-full overflow-hidden transition-all duration-300 transform active:scale-95 border group shadow-sm bg-white/10 backdrop-blur-sm mb-4 ${getButtonClass()}`}
          style={{ borderColor: `${theme.primary}44`, color: theme.text }}
        >
          <div className="flex">
            {link.thumbnail ? (
              <img src={link.thumbnail} alt={link.title} className="w-24 h-24 object-cover" />
            ) : (
              <div className="w-24 h-24 bg-white/5 flex items-center justify-center border-r border-white/10">
                <ShoppingBag size={32} className="opacity-20" />
              </div>
            )}
            <div className="flex-1 p-3 flex flex-col justify-between text-left">
              <div>
                <p className="font-black text-sm">{link.title}</p>
                <p className="text-[10px] opacity-60 line-clamp-1">Limited edition product</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold" style={{ color: theme.primary }}>
                  {link.config?.price ? `$${link.config.price}` : 'View Store'}
                </span>
                <Tag size={12} className="opacity-30" />
              </div>
            </div>
          </div>
        </button>
      );
    }

    return (
      <button
        key={link.id}
        onClick={() => handleLinkAction(link)}
        className={`
          w-full py-4 px-5 flex items-center justify-between transition-all duration-300 transform
          active:scale-95 border group shadow-md bg-white/5 backdrop-blur-md mb-3 hover:bg-white/10
          ${getButtonClass()}
        `}
        style={{ borderColor: `${theme.primary}33`, color: theme.text }}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110" style={{ backgroundColor: theme.primary, color: '#fff' }}>
            {link.type === LinkType.PAYMENT ? <Heart size={20} /> : <ExternalLink size={20} />}
          </div>
          <div className="text-left">
             <span className="font-black text-sm block tracking-tight">{link.title}</span>
             {link.type === LinkType.PAYMENT && <span className="text-[10px] opacity-60 font-bold">Donate ${link.config?.amount || 5}</span>}
          </div>
        </div>
        <ChevronRight size={18} className="opacity-20 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
      </button>
    );
  };

  return (
    <div className={`flex justify-center items-center ${isPublic ? 'min-h-screen w-full py-12' : 'h-full p-4'}`}>
      <div className={`${isPublic ? 'w-full max-w-md' : 'relative w-[340px] h-[680px] border-[8px] border-slate-900 rounded-[3rem] shadow-2xl overflow-hidden bg-white'}`}>
        {!isPublic && <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-20"></div>}

        <div 
          className="h-full overflow-y-auto custom-scrollbar flex flex-col items-center pb-20" 
          style={{ backgroundColor: theme.background, color: theme.text, fontFamily: font }}
        >
          <div className="w-full px-8 pt-16 pb-10 flex flex-col items-center text-center backdrop-blur-md">
            <div className="relative mb-6">
              <img src={profile.profileImage} className="w-28 h-28 rounded-full border-4 border-white/20 shadow-2xl object-cover" alt={profile.displayName} />
              <div className="absolute inset-0 rounded-full border border-white/10 animate-pulse"></div>
            </div>
            <h1 className="text-3xl font-black mb-2 tracking-tighter">{profile.displayName}</h1>
            <p className="text-sm font-medium opacity-70 mb-6 max-w-[260px] leading-relaxed">{profile.bio}</p>
            <div className="w-12 h-1.5 rounded-full opacity-20" style={{ backgroundColor: theme.text }}></div>
          </div>

          <div className="w-full px-6">
            {profile.links.filter(l => l.active).map(renderCard)}
          </div>

          <div className="mt-12 opacity-30 hover:opacity-100 transition-opacity flex items-center gap-2 cursor-pointer grayscale hover:grayscale-0">
             <div className="w-6 h-6 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-lg shadow-lg"></div>
             <span className="text-[11px] font-black uppercase tracking-widest">Linkage Shrinkage</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preview;
