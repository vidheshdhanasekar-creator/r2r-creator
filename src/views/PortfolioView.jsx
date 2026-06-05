import React, { useContext, useState } from 'react';
import { 
  Eye, Heart, Trash2, Plus, X, 
  Sparkles, Award, BarChart3, TrendingUp, Share2
} from 'lucide-react';
import { AppContext } from '../context/AppContext';

const PRESET_COVERS = [
  { label: 'Fashion Lookbook', url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80' },
  { label: 'Urban Architecture', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80' },
  { label: 'Fitness Motivation', url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80' },
];

export default function PortfolioView() {
  const { portfolio, addPortfolioItem, deletePortfolioItem, toggleFeaturePortfolio } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('Reels');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState('Reels');
  const [newCoverUrl, setNewCoverUrl] = useState('');

  const filteredPortfolio = portfolio.filter(item => item.type === activeTab);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTitle) return;

    const finalCover = newCoverUrl || PRESET_COVERS[0].url;

    addPortfolioItem({
      title: newTitle,
      type: newType,
      coverUrl: finalCover
    });

    // Reset
    setNewTitle('');
    setNewType('Reels');
    setNewCoverUrl('');
    setShowAddForm(false);
  };

  const selectPreset = (url) => {
    setNewCoverUrl(url);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight Poppins text-white">
            Portfolio Manager
          </h1>
          <p className="text-sm text-[#A1A1A1] mt-1 font-medium">
            Upload, organize, and showcase your best cinematography and photography.
          </p>
        </div>

        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-brand-gradient text-white hover:opacity-95 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 shadow-md transition-opacity self-start sm:self-auto cursor-pointer shadow-brand-primary/20"
        >
          {showAddForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showAddForm ? 'Cancel Upload' : 'Upload Work'}
        </button>
      </div>

      {/* Analytics Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card-theme p-4 flex items-center gap-4 bg-[#141414] border-white/5">
          <div className="p-3 bg-brand-primary/10 rounded-xl text-brand-primary">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#A1A1A1] font-bold uppercase tracking-wider">Total Views</p>
            <p className="text-xl font-bold text-white font-sans">428.5K</p>
          </div>
        </div>

        <div className="card-theme p-4 flex items-center gap-4 bg-[#141414] border-white/5">
          <div className="p-3 bg-brand-secondary/10 rounded-xl text-brand-secondary">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#A1A1A1] font-bold uppercase tracking-wider">Avg Engagement</p>
            <p className="text-xl font-bold text-white font-sans">14.8%</p>
          </div>
        </div>

        <div className="card-theme p-4 flex items-center gap-4 bg-[#141414] border-white/5">
          <div className="p-3 bg-brand-accent/10 rounded-xl text-brand-accent">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#A1A1A1] font-bold uppercase tracking-wider">Featured Items</p>
            <p className="text-xl font-bold text-white font-sans">
              {portfolio.filter(item => item.featured).length} Active
            </p>
          </div>
        </div>
      </div>

      {/* Add Media Drawer / Inline Panel */}
      {showAddForm && (
        <div className="card-theme p-6 bg-[#141414] border-brand-primary/20 max-w-xl">
          <h3 className="font-extrabold text-sm mb-4 text-white">Add Portfolio Item</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#A1A1A1] uppercase mb-1">Title</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Neon Tokyo Street Walk"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-white/10 bg-[#0B0B0B] text-white outline-none focus:border-brand-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#A1A1A1] uppercase mb-1">Media Type</label>
                <select 
                  value={newType}
                  onChange={(e) => setNewType(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-white/10 bg-[#0B0B0B] text-white outline-none font-bold"
                >
                  <option value="Reels">Reels</option>
                  <option value="Photos">Photos</option>
                  <option value="Videos">Videos</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#A1A1A1] uppercase mb-1">Cover Image Link</label>
              <input 
                type="url" 
                value={newCoverUrl}
                onChange={(e) => setNewCoverUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3 py-2 text-xs rounded-xl border border-white/10 bg-[#0B0B0B] text-white outline-none focus:border-brand-primary"
              />
              
              <div className="mt-3">
                <p className="text-[10px] font-bold text-[#A1A1A1] mb-1.5 uppercase tracking-wide">Or select preset cover:</p>
                <div className="flex gap-2">
                  {PRESET_COVERS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => selectPreset(preset.url)}
                      className={`flex-1 p-1 rounded-xl border text-[10px] font-bold overflow-hidden text-ellipsis whitespace-nowrap transition-all ${
                        newCoverUrl === preset.url 
                          ? 'border-brand-primary bg-brand-primary/5 text-brand-primary' 
                          : 'border-white/10 bg-[#0B0B0B] text-zinc-300 hover:border-slate-400'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-brand-gradient text-white hover:opacity-95 font-bold py-2 px-4 rounded-xl text-xs shadow-md transition-opacity cursor-pointer shadow-brand-primary/20"
            >
              Add to Portfolio
            </button>
          </form>
        </div>
      )}

      {/* Tabs navigation */}
      <div className="flex justify-between items-center border-b border-theme pb-2">
        <div className="flex gap-4">
          {['Reels', 'Photos', 'Videos'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative pb-2.5 text-sm font-bold transition-all cursor-pointer ${
                activeTab === tab 
                  ? 'text-white' 
                  : 'text-[#A1A1A1] hover:text-white'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gradient" />
              )}
            </button>
          ))}
        </div>
        
        <span className="text-xs text-[#A1A1A1] font-semibold">
          {filteredPortfolio.length} items listed
        </span>
      </div>

      {/* Portfolio Grid Layout */}
      {filteredPortfolio.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPortfolio.map((item) => (
            <div 
              key={item.id}
              className="group card-theme overflow-hidden relative shadow-sm hover:shadow-lg transition-all rounded-20 flex flex-col justify-between bg-[#141414] border-white/5"
            >
              {/* Media Container */}
              <div className="relative aspect-[4/5] bg-[#0B0B0B] overflow-hidden">
                <img 
                  src={item.coverUrl} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Dark Vignette Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-85 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white" />

                {/* Performance stats overlay */}
                <div className="absolute inset-0 flex flex-col justify-between p-4 text-white opacity-85 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  {/* Top Bar inside overlay: Featured Badge */}
                  <div className="flex justify-between items-center w-full">
                    {item.featured && (
                      <span className="bg-brand-gradient text-white text-[9px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" />
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Bottom Bar */}
                  <div className="flex justify-between items-center w-full">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-xs font-semibold">
                        {item.type === 'Photos' ? <Heart className="w-3.5 h-3.5 text-brand-accent fill-current" /> : <Eye className="w-3.5 h-3.5 text-white" />}
                        <span>{item.views}</span>
                      </div>
                      <span className="text-[10px] text-white/80 font-medium">Engage: {item.engagement}</span>
                    </div>
                  </div>
                </div>

                {/* Action triggers */}
                <div className="absolute top-4 right-4 flex gap-1.5 opacity-85 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button
                    onClick={() => toggleFeaturePortfolio(item.id)}
                    className={`p-2 rounded-xl border backdrop-blur-md cursor-pointer transition-colors shadow-sm ${
                      item.featured
                        ? 'bg-brand-primary/20 border-brand-primary/45 text-brand-primary hover:bg-brand-primary/30'
                        : 'bg-black/60 border-white/5 text-white hover:bg-black/80'
                    }`}
                    title={item.featured ? 'Unfeature work' : 'Feature work'}
                  >
                    <Award className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={() => deletePortfolioItem(item.id)}
                    className="p-2 rounded-xl bg-black/60 border border-white/5 hover:bg-brand-accent/20 hover:border-brand-accent/30 text-white hover:text-brand-accent backdrop-blur-md cursor-pointer transition-colors shadow-sm"
                    title="Delete item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Title Section */}
              <div className="p-4 bg-[#141414] border-t border-white/5">
                <h4 className="font-extrabold text-sm truncate text-white">
                  {item.title}
                </h4>
                <p className="text-[10px] text-[#A1A1A1] font-semibold mt-1">
                  Added on {item.date}
                </p>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="card-theme p-12 text-center max-w-md mx-auto space-y-3 bg-[#141414] border-white/5">
          <p className="text-zinc-400 font-medium text-sm">No items in the "{activeTab}" collection.</p>
          <button 
            onClick={() => setShowAddForm(true)}
            className="text-xs font-bold text-brand-primary hover:underline cursor-pointer"
          >
            Create first upload
          </button>
        </div>
      )}

    </div>
  );
}
