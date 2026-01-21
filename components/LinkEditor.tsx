
import React, { useState } from 'react';
import { Plus, GripVertical, Trash2, ExternalLink, Settings, Eye, EyeOff, Youtube, Music, Mail, Calendar, Link as LinkIcon, Clock, CreditCard, Download } from 'lucide-react';
import { LinkItem, LinkType } from '../types';

interface LinkEditorProps {
  links: LinkItem[];
  onUpdate: (links: LinkItem[]) => void;
}

const LinkEditor: React.FC<LinkEditorProps> = ({ links, onUpdate }) => {
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newType, setNewType] = useState<LinkType>(LinkType.STANDARD);
  const [editingId, setEditingId] = useState<string | null>(null);

  const addLink = () => {
    if (!newTitle || (!newUrl && newType !== LinkType.EMAIL_COLLECTION)) return;
    const newLink: LinkItem = {
      id: Math.random().toString(36).substr(2, 9),
      type: newType,
      title: newTitle,
      url: newUrl || '#',
      active: true,
      config: newType === LinkType.PAYMENT ? { amount: 5 } : {}
    };
    onUpdate([newLink, ...links]);
    setNewTitle('');
    setNewUrl('');
    setNewType(LinkType.STANDARD);
  };

  const updateConfig = (id: string, key: string, value: any) => {
    onUpdate(links.map(l => l.id === id ? { ...l, config: { ...l.config, [key]: value } } : l));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Plus size={20} className="text-indigo-600" />
          Add Pro Card
        </h3>
        
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 custom-scrollbar">
          {[
            { type: LinkType.STANDARD, icon: <LinkIcon size={14}/>, label: 'Standard' },
            { type: LinkType.PAYMENT, icon: <CreditCard size={14}/>, label: 'Tip Jar' },
            { type: LinkType.EMAIL_COLLECTION, icon: <Mail size={14}/>, label: 'Newsletter' },
            { type: LinkType.VIDEO, icon: <Youtube size={14}/>, label: 'Video' },
            { type: LinkType.CALENDLY, icon: <Calendar size={14}/>, label: 'Booking' },
          ].map((item) => (
            <button
              key={item.type}
              onClick={() => setNewType(item.type)}
              className={`
                flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all
                ${newType === item.type ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-gray-50 text-gray-500 border-gray-100 hover:border-indigo-200'}
              `}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Card Label"
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-medium"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder={newType === LinkType.EMAIL_COLLECTION ? 'List Name (Optional)' : 'URL'}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-medium"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
          />
        </div>
        <button
          onClick={addLink}
          disabled={!newTitle}
          className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg"
        >
          Add to Profile
        </button>
      </div>

      <div className="space-y-4">
        {links.map((link) => (
          <div key={link.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="cursor-grab text-gray-300">
                <GripVertical size={20} />
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-800 text-sm">{link.title}</p>
                <p className="text-[11px] text-gray-400 truncate max-w-[200px]">{link.url}</p>
              </div>
              <button 
                onClick={() => setEditingId(editingId === link.id ? null : link.id)}
                className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
              >
                <Settings size={18} />
              </button>
            </div>

            {editingId === link.id && (
              <div className="mt-4 pt-4 border-t border-gray-50 animate-in slide-in-from-top-2">
                {link.type === LinkType.PAYMENT && (
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-500 uppercase">Tip Amount ($)</label>
                    <input 
                      type="number" 
                      className="w-full px-3 py-1.5 border rounded-lg text-sm"
                      value={link.config?.amount || 5}
                      onChange={(e) => updateConfig(link.id, 'amount', e.target.value)}
                    />
                  </div>
                )}
                {link.type === LinkType.EMAIL_COLLECTION && (
                  <div className="bg-indigo-50 p-3 rounded-lg text-[11px] text-indigo-700 font-medium">
                    Email subscribers will be automatically sent to your Resend.com mailing list.
                  </div>
                )}
                <div className="mt-4 flex justify-end">
                  <button onClick={() => onUpdate(links.filter(l => l.id !== link.id))} className="text-red-500 text-xs font-bold flex items-center gap-1">
                    <Trash2 size={12} /> Delete Card
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LinkEditor;
