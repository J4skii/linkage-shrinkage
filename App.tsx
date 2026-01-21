
import React, { useState, useEffect } from 'react';
import { UserProfile, LinkItem } from './types';
import { INITIAL_PROFILE } from './constants';
import { 
  Link as LinkIcon, Palette, BarChart3, Settings, Eye, LogOut, Check, Copy,
  LayoutDashboard, Share2, ChevronRight, X, QrCode, Download, ExternalLink, Loader2
} from 'lucide-react';
import Preview from './components/Preview';
import LinkEditor from './components/LinkEditor';
import AppearanceEditor from './components/AppearanceEditor';
import AnalyticsView from './components/AnalyticsView';
import { api } from './services/api';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [activeTab, setActiveTab] = useState<'links' | 'appearance' | 'analytics' | 'settings'>('links');
  const [isCopied, setIsCopied] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  
  // Routing State
  const [view, setView] = useState<'builder' | 'public'>('builder');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleRouting = async () => {
      const path = window.location.pathname.replace('/', '');
      if (path && path !== 'dashboard' && path !== '') {
        try {
          // Attempt to fetch public profile from Supabase
          const data = await api.getProfile(path);
          if (data) {
            setProfile(data as any);
            setView('public');
          }
        } catch (e) {
          console.warn('Profile not found, staying in builder mode.');
          setView('builder');
        }
      } else {
        // Load builder from local storage (or eventually Supabase Auth session)
        const saved = localStorage.getItem('ls_profile_v3');
        if (saved) {
          try { setProfile(JSON.parse(saved)); } catch (e) { }
        }
        setView('builder');
      }
      setLoading(false);
    };

    handleRouting();
  }, []);

  useEffect(() => {
    if (view === 'builder') {
      localStorage.setItem('ls_profile_v3', JSON.stringify(profile));
    }
  }, [profile, view]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/${profile.username}`);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const updateLinks = (links: LinkItem[]) => {
    setProfile(prev => ({ ...prev, links }));
  };

  const updateProfile = (updatedProfile: UserProfile) => {
    setProfile(updatedProfile);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
        <p className="font-black text-gray-400 uppercase tracking-widest text-xs">Shrinking your links...</p>
      </div>
    );
  }

  // PUBLIC PROFILE VIEW
  if (view === 'public') {
    return (
      <div className="min-h-screen bg-gray-950">
        <Preview profile={profile} isPublic={true} />
      </div>
    );
  }

  // BUILDER VIEW
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#f9fafb]">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden md:flex w-20 lg:w-64 bg-white border-r border-gray-100 flex-col py-8 px-4 fixed h-full z-30 shadow-sm">
        <div className="flex items-center gap-2 mb-12 px-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-2xl italic shadow-lg shadow-indigo-100">L</div>
          <span className="hidden lg:block font-black text-xl tracking-tighter text-indigo-900">LINKAGE<span className="text-indigo-400">S</span></span>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { id: 'links', label: 'Links', icon: <LinkIcon size={20} /> },
            { id: 'appearance', label: 'Appearance', icon: <Palette size={20} /> },
            { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={20} /> },
            { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm
                ${activeTab === item.id 
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 translate-x-1' 
                  : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'}
              `}
            >
              {item.icon}
              <span className="hidden lg:block">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="pt-8 mt-auto border-t border-gray-100">
           <div className="flex items-center gap-3 px-2 mb-6">
              <div className="relative">
                <img src={profile.profileImage} className="w-10 h-10 rounded-full border-2 border-indigo-50 shadow-sm object-cover" alt="Avatar" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="hidden lg:block overflow-hidden">
                <p className="text-xs font-black truncate text-gray-800">{profile.displayName}</p>
                <p className="text-[10px] text-indigo-400 font-bold tracking-widest uppercase">Elite</p>
              </div>
           </div>
           <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-600 transition-colors font-bold text-sm">
            <LogOut size={20} />
            <span className="hidden lg:block">Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:ml-20 lg:ml-64 relative min-h-screen">
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="md:hidden w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black italic shadow-lg shadow-indigo-100">L</div>
             <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-full text-[10px] font-black text-emerald-600 border border-emerald-100 uppercase tracking-widest">
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
               Live & Public
             </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 font-bold bg-gray-50 px-4 py-2 rounded-xl border border-gray-100 hover:bg-white transition-all group cursor-pointer" onClick={handleCopyLink}>
               <span className="opacity-40 group-hover:opacity-100 transition-opacity">/{profile.username}</span>
               {isCopied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} className="opacity-20 group-hover:opacity-100" />}
             </div>
             <button onClick={() => setIsShareModalOpen(true)} className="p-2.5 text-gray-400 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-all border border-transparent hover:border-indigo-100">
               <Share2 size={20} />
             </button>
             <button onClick={() => setIsPreviewOpen(!isPreviewOpen)} className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-black shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all text-xs uppercase tracking-widest">
               {isPreviewOpen ? <LayoutDashboard size={14} /> : <Eye size={14} />}
               {isPreviewOpen ? 'Editor' : 'Preview'}
             </button>
          </div>
        </header>

        <div className="p-4 md:p-8 lg:p-12 max-w-4xl mx-auto w-full">
           {!isPreviewOpen ? (
             <div className="animate-in fade-in slide-in-from-bottom-6 duration-500">
               {activeTab === 'links' && (
                 <div>
                   <div className="mb-10">
                     <h2 className="text-4xl font-black tracking-tighter mb-2 text-indigo-950">Manage Links</h2>
                     <p className="text-gray-400 font-medium">Create your digital ecosystem.</p>
                   </div>
                   <LinkEditor links={profile.links} onUpdate={updateLinks} />
                 </div>
               )}
               {activeTab === 'appearance' && (
                 <div>
                    <div className="mb-10">
                      <h2 className="text-4xl font-black tracking-tighter mb-2 text-indigo-950">Design Hub</h2>
                      <p className="text-gray-400 font-medium">Style your brand with precision.</p>
                    </div>
                    <AppearanceEditor profile={profile} onUpdate={updateProfile} />
                 </div>
               )}
               {activeTab === 'analytics' && <AnalyticsView />}
               {activeTab === 'settings' && (
                 <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4">
                   <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-300">
                      <Settings size={32} />
                   </div>
                   <div>
                     <p className="text-lg font-black text-gray-800 tracking-tight">Account Settings</p>
                     <p className="text-sm text-gray-400 font-medium">Advanced dashboard tools coming in the next update.</p>
                   </div>
                 </div>
               )}
             </div>
           ) : (
             <div className="md:hidden">
               <Preview profile={profile} />
             </div>
           )}
        </div>

        <div className={`hidden md:block fixed right-12 top-24 transition-all duration-700 transform ${isPreviewOpen ? 'scale-110 translate-x-[-30%]' : ''}`}>
           <div className="bg-slate-200/40 backdrop-blur-xl p-5 rounded-[4.5rem] shadow-2xl border border-white/50 ring-1 ring-black/5">
             <Preview profile={profile} />
           </div>
        </div>
      </main>

      {/* Share Modal */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-indigo-950/60 backdrop-blur-sm" onClick={() => setIsShareModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-sm rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 text-center">
              <button onClick={() => setIsShareModalOpen(false)} className="absolute top-6 right-6 p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
                <X size={20} />
              </button>
              <div className="mb-6">
                <h3 className="text-2xl font-black tracking-tight text-indigo-950 mb-1">Share Profile</h3>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Connect your worlds</p>
              </div>
              <div className="bg-indigo-50 p-6 rounded-[2rem] mb-8 inline-block shadow-inner border border-indigo-100/50">
                <div className="w-48 h-48 bg-white p-4 rounded-2xl shadow-sm flex items-center justify-center border border-indigo-200">
                   <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${window.location.origin}/${profile.username}&color=6366f1`} alt="QR Code" className="w-full h-full" />
                </div>
              </div>
              <div className="space-y-3">
                <button onClick={handleCopyLink} className="w-full bg-indigo-600 text-white py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                  {isCopied ? <Check size={18} /> : <Copy size={18} />}
                  {isCopied ? 'Link Copied!' : 'Copy Link'}
                </button>
                <div className="flex gap-3">
                  <button className="flex-1 py-3 border-2 border-gray-100 rounded-2xl font-bold text-xs text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-2 transition-all">
                    <Download size={16} /> SVG
                  </button>
                  <a href={`/${profile.username}`} target="_blank" rel="noreferrer" className="flex-1 py-3 border-2 border-gray-100 rounded-2xl font-bold text-xs text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-2 transition-all">
                    <ExternalLink size={16} /> Live
                  </a>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-4 border-t border-gray-100 text-center">
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Powered by Linkage Shrinkage v2.0</p>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-100 px-6 py-4 flex justify-between items-center z-40 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
        <button onClick={() => { setActiveTab('links'); setIsPreviewOpen(false); }} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'links' && !isPreviewOpen ? 'text-indigo-600 scale-110' : 'text-gray-400 opacity-60'}`}>
          <LinkIcon size={20} />
          <span className="text-[10px] font-black tracking-tighter">LINKS</span>
        </button>
        <button onClick={() => { setActiveTab('appearance'); setIsPreviewOpen(false); }} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'appearance' && !isPreviewOpen ? 'text-indigo-600 scale-110' : 'text-gray-400 opacity-60'}`}>
          <Palette size={20} />
          <span className="text-[10px] font-black tracking-tighter">DESIGN</span>
        </button>
        <div className="relative -top-8">
           <button 
             onClick={() => setIsPreviewOpen(!isPreviewOpen)}
             className={`w-16 h-16 rounded-[2rem] flex items-center justify-center text-white shadow-2xl transition-all duration-500 transform ${isPreviewOpen ? 'bg-indigo-950 rotate-180' : 'bg-indigo-600'}`}
            >
             {isPreviewOpen ? <X size={24} /> : <Eye size={24} />}
           </button>
        </div>
        <button onClick={() => { setActiveTab('analytics'); setIsPreviewOpen(false); }} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'analytics' && !isPreviewOpen ? 'text-indigo-600 scale-110' : 'text-gray-400 opacity-60'}`}>
          <BarChart3 size={20} />
          <span className="text-[10px] font-black tracking-tighter">STATS</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400 opacity-60">
          <QrCode size={20} onClick={() => setIsShareModalOpen(true)} />
          <span className="text-[10px] font-black tracking-tighter">SHARE</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
