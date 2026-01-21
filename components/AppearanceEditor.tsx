
import React, { useState } from 'react';
import { Palette, Layout, Type, Sparkles, Wand2, Plus, Globe, Search, Monitor, Share2 } from 'lucide-react';
import { UserProfile, ButtonStyle, AnimationEffect, ColorScent } from '../types';
import { SCENT_PROFILES } from '../constants';
import { geminiService } from '../services/gemini';

interface AppearanceEditorProps {
  profile: UserProfile;
  onUpdate: (profile: UserProfile) => void;
}

const AppearanceEditor: React.FC<AppearanceEditorProps> = ({ profile, onUpdate }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'theme' | 'seo'>('theme');

  const updateTheme = (theme: ColorScent) => {
    onUpdate({ ...profile, theme });
  };

  const updateButtonStyle = (buttonStyle: ButtonStyle) => {
    onUpdate({ ...profile, buttonStyle });
  };

  const updateAnimation = (animation: AnimationEffect) => {
    onUpdate({ ...profile, animation });
  };

  const generateAIBio = async () => {
    setIsGenerating(true);
    const newBio = await geminiService.generateBio(profile.displayName + ' ' + (profile.bio || 'creative'));
    onUpdate({ ...profile, bio: newBio });
    setIsGenerating(false);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Sub Navigation */}
      <div className="flex gap-4 border-b border-gray-100">
        <button 
          onClick={() => setActiveSubTab('theme')}
          className={`pb-4 text-sm font-bold transition-all px-2 ${activeSubTab === 'theme' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          Design & Themes
        </button>
        <button 
          onClick={() => setActiveSubTab('seo')}
          className={`pb-4 text-sm font-bold transition-all px-2 ${activeSubTab === 'seo' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          SEO & Branding
        </button>
      </div>

      {activeSubTab === 'theme' ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
          {/* Profile Section */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Layout size={20} className="text-indigo-600" />
              Profile Identity
            </h3>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="relative group cursor-pointer">
                  <img 
                    src={profile.profileImage} 
                    className="w-24 h-24 rounded-full object-cover border-4 border-gray-50 shadow-lg"
                    alt="Profile"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white text-xs font-bold">Change</span>
                  </div>
                </div>
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Display Name</label>
                  <input 
                    type="text" 
                    value={profile.displayName}
                    onChange={(e) => onUpdate({...profile, displayName: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-bold text-gray-400 uppercase">Bio</label>
                    <button 
                      onClick={generateAIBio}
                      disabled={isGenerating}
                      className="text-[10px] font-black text-indigo-600 flex items-center gap-1 hover:underline disabled:opacity-50"
                    >
                      <Wand2 size={10} /> {isGenerating ? 'GENIUSING...' : 'AI REWRITE'}
                    </button>
                  </div>
                  <textarea 
                    value={profile.bio}
                    onChange={(e) => onUpdate({...profile, bio: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 h-20 resize-none text-sm leading-relaxed"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Color Scents */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Palette size={20} className="text-indigo-600" />
              Color Scents
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {SCENT_PROFILES.map((scent) => (
                <button
                  key={scent.id}
                  onClick={() => updateTheme(scent)}
                  className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 group ${profile.theme.id === scent.id ? 'border-indigo-600 bg-indigo-50 shadow-sm' : 'border-gray-100 hover:border-indigo-200'}`}
                >
                  <div className="flex gap-1">
                    <div className="w-4 h-4 rounded-full border border-black/5" style={{ background: scent.primary }}></div>
                    <div className="w-4 h-4 rounded-full border border-black/5" style={{ background: scent.secondary }}></div>
                    <div className="w-4 h-4 rounded-full border border-black/5" style={{ background: scent.background }}></div>
                  </div>
                  <span className="text-xs font-bold text-gray-600 group-hover:text-gray-900">{scent.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Buttons & Style */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Sparkles size={20} className="text-indigo-600" />
              Style & Polish
            </h3>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-3">Button Shape</label>
                <div className="flex gap-4">
                  {[ButtonStyle.SQUARE, ButtonStyle.ROUNDED, ButtonStyle.PILL, ButtonStyle.SOFT].map((style) => (
                    <button
                      key={style}
                      onClick={() => updateButtonStyle(style)}
                      className={`
                        flex-1 h-12 border-2 rounded-xl transition-all flex items-center justify-center
                        ${profile.buttonStyle === style ? 'border-indigo-600 bg-indigo-50 shadow-sm' : 'border-gray-100 hover:border-gray-200'}
                      `}
                    >
                      <div className={`w-10 h-5 border-2 border-gray-400/50 ${
                        style === ButtonStyle.SQUARE ? 'rounded-none' : 
                        style === ButtonStyle.ROUNDED ? 'rounded' : 
                        style === ButtonStyle.PILL ? 'rounded-full' : 'rounded-lg'
                      }`}></div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-300">
          {/* SEO Section */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Search size={20} className="text-indigo-600" />
                  SEO Management
                </h3>
                <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Optimized
                </div>
             </div>
             <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Page Title (Meta)</label>
                  <input 
                    type="text" 
                    placeholder="E.g. Jaden Praeto | Links"
                    value={profile.seo.title}
                    onChange={(e) => onUpdate({...profile, seo: { ...profile.seo, title: e.target.value }})}
                    className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Meta Description</label>
                  <textarea 
                    placeholder="E.g. The official digital identity for Jaden Praeto..."
                    value={profile.seo.description}
                    onChange={(e) => onUpdate({...profile, seo: { ...profile.seo, description: e.target.value }})}
                    className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 h-20 resize-none text-sm"
                  />
                </div>
             </div>
          </section>

          {/* Social Preview Simulator */}
          <section className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
             <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
               <Share2 size={14} />
               Social Preview Simulator
             </h3>
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden max-w-sm mx-auto">
                <img src={profile.profileImage} className="w-full h-32 object-cover opacity-50 bg-indigo-100" alt="Preview" />
                <div className="p-3 border-t">
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight">linkage-shrinkage.me</p>
                  <p className="text-sm font-bold text-indigo-600 mt-1">{profile.seo.title || profile.displayName}</p>
                  <p className="text-xs text-gray-500 line-clamp-2 mt-1">{profile.seo.description || profile.bio}</p>
                </div>
             </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default AppearanceEditor;
