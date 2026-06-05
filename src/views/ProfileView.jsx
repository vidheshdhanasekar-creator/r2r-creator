import React, { useContext, useState } from 'react';
import { 
  ShieldCheck, Camera, Globe, Award, 
  Link, Plus, X, Edit3, Check
} from 'lucide-react';

const Instagram = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Youtube = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
  </svg>
);

import { AppContext } from '../context/AppContext';

export default function ProfileView() {
  const { profile, updateProfile } = useContext(AppContext);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [title, setTitle] = useState(profile.title);
  const [bio, setBio] = useState(profile.bio);
  
  // Equipment tag states
  const [newEquip, setNewEquip] = useState('');
  const [equipList, setEquipList] = useState(profile.equipment);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      name,
      title,
      bio,
      equipment: equipList
    });
    setIsEditing(false);
  };

  const handleAddEquip = (e) => {
    e.preventDefault();
    if (!newEquip.trim()) return;
    if (equipList.includes(newEquip.trim())) {
      setNewEquip('');
      return;
    }
    const updated = [...equipList, newEquip.trim()];
    setEquipList(updated);
    setNewEquip('');
    if (!isEditing) {
      updateProfile({ equipment: updated });
    }
  };

  const handleRemoveEquip = (itemToRemove) => {
    const updated = equipList.filter(item => item !== itemToRemove);
    setEquipList(updated);
    if (!isEditing) {
      updateProfile({ equipment: updated });
    }
  };

  return (
    <div className="space-y-6 font-sans pb-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight Poppins text-white">
            Creator Profile
          </h1>
          <p className="text-sm text-[#A1A1A1] mt-1 font-medium">
            Customize your bio, camera gear index, and social links visible on public portfolios.
          </p>
        </div>

        <button 
          onClick={() => {
            if (isEditing) {
              setName(profile.name);
              setTitle(profile.title);
              setBio(profile.bio);
              setEquipList(profile.equipment);
              setIsEditing(false);
            } else {
              setIsEditing(true);
            }
          }}
          className="bg-[#141414] hover:bg-[#222] text-zinc-300 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 transition-colors self-start sm:self-auto cursor-pointer border border-white/5"
        >
          {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
          {isEditing ? 'Cancel Edit' : 'Edit Showcase'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Card View */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Card Header */}
          <div className="card-theme p-6 md:p-8 relative bg-[#141414] border-white/5">
            
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6">
              <div className="relative shrink-0">
                <img 
                  src={profile.avatar} 
                  alt={profile.name} 
                  className="w-24 h-24 rounded-20 object-cover ring-4 ring-white/5"
                />
                {profile.verified && (
                  <div 
                    className="absolute -bottom-1 -right-1 bg-brand-primary text-white p-1 rounded-full ring-4 ring-[#141414]"
                    title="Verified Creator Badge"
                  >
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-3.5">
                {isEditing ? (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold text-[#A1A1A1] uppercase mb-1">Display Name</label>
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-xl border border-white/10 bg-[#0B0B0B] text-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#A1A1A1] uppercase mb-1">Professional Title</label>
                      <input 
                        type="text" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-xl border border-white/10 bg-[#0B0B0B] text-white outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <h2 className="text-xl md:text-2xl font-bold font-sans tracking-tight text-white">{profile.name}</h2>
                      <span className="bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-brand-primary/15">
                        Pro Level
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#A1A1A1] mt-1">{profile.title}</p>
                  </div>
                )}

                <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-xs font-bold text-[#A1A1A1]">
                  <div className="flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-[#FF8C1A]" />
                    <span>Exp: {profile.experience}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#FF8C1A]" />
                    <span>Drone Licensed (Part 107)</span>
                  </div>
                </div>
              </div>
            </div>

            <hr className="border-theme my-6" />

            {/* Bio Block */}
            <div className="space-y-2">
              <h3 className="text-xs uppercase font-extrabold tracking-wider text-[#A1A1A1]">Bio</h3>
              {isEditing ? (
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows="3"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-white/10 bg-[#0B0B0B] text-white outline-none resize-none"
                />
              ) : (
                <p className="text-xs md:text-sm leading-relaxed text-zinc-300 font-medium">
                  {profile.bio}
                </p>
              )}
            </div>

            {isEditing && (
              <button
                onClick={handleSave}
                className="mt-6 w-full bg-brand-gradient text-white hover:opacity-95 font-bold py-2.5 px-4 rounded-xl text-xs shadow-md transition-opacity flex items-center justify-center gap-1.5 cursor-pointer shadow-brand-primary/20"
              >
                <Check className="w-4 h-4" />
                Save Changes
              </button>
            )}

          </div>

          {/* Camera Equipment List */}
          <div className="card-theme p-6 md:p-8 space-y-4 bg-[#141414] border-white/5">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xs uppercase font-extrabold tracking-wider text-[#A1A1A1]">Equipment Owned</h3>
                <p className="text-[10px] text-zinc-550 font-semibold mt-0.5">Let clients know what gear you shoot on.</p>
              </div>
            </div>

            {/* Tag Cloud */}
            <div className="flex flex-wrap gap-2">
              {equipList.map((eq, i) => (
                <span 
                  key={i} 
                  className="inline-flex items-center gap-1 bg-[#1A1A1A] text-zinc-300 text-xs font-semibold px-3 py-1.5 rounded-xl border border-white/5"
                >
                  <Camera className="w-3.5 h-3.5 text-brand-primary" />
                  <span>{eq}</span>
                  <button 
                    onClick={() => handleRemoveEquip(eq)}
                    className="ml-1 text-slate-550 hover:text-brand-accent cursor-pointer"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>

            {/* Tag Adder Form */}
            <form onSubmit={handleAddEquip} className="flex gap-2 pt-2">
              <input 
                type="text" 
                value={newEquip}
                onChange={(e) => setNewEquip(e.target.value)}
                placeholder="e.g. Sony FX3 Cinema Line"
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-white/10 bg-[#0B0B0B] text-white outline-none focus:border-brand-primary"
              />
              <button 
                type="submit"
                className="bg-brand-primary hover:bg-brand-primary/90 text-white font-bold px-3 py-2 rounded-xl text-xs transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Gear
              </button>
            </form>
          </div>

        </div>

        {/* Column Right: Credentials, Languages & Socials */}
        <div className="space-y-6">
          
          {/* Socials Media Links */}
          <div className="card-theme p-6 space-y-4 bg-[#141414] border-white/5">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-[#A1A1A1]">Social Connections</h3>
            
            <div className="space-y-3 font-semibold text-xs text-zinc-300">
              <div className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#1A1A1A]/40 border border-white/5 transition-colors">
                <Instagram className="w-4 h-4 text-brand-primary" />
                <span className="truncate">{profile.socialLinks.instagram}</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#1A1A1A]/40 border border-white/5 transition-colors">
                <Youtube className="w-4 h-4 text-brand-primary" />
                <span className="truncate">{profile.socialLinks.youtube}</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#1A1A1A]/40 border border-white/5 transition-colors">
                <Link className="w-4 h-4 text-brand-secondary" />
                <span className="truncate">{profile.portfolioLinks.personal}</span>
              </div>
            </div>
          </div>

          {/* Languages Spoken & drone stats */}
          <div className="card-theme p-6 space-y-4 bg-[#141414] border-white/5">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-[#A1A1A1]">Service Logistics</h3>
            
            <div className="space-y-3 text-xs font-semibold">
              <div>
                <span className="text-[10px] text-[#A1A1A1] block font-bold uppercase tracking-wider">Languages Spoken</span>
                <p className="mt-1 text-zinc-300">
                  {profile.languages.join(', ')}
                </p>
              </div>

              <hr className="border-theme" />

              <div>
                <span className="text-[10px] text-[#A1A1A1] block font-bold uppercase tracking-wider">Certificates</span>
                <ul className="mt-1.5 space-y-1.5">
                  {profile.certificates.map((cert, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-zinc-300">
                      <Award className="w-3.5 h-3.5 text-[#FF8C1A] shrink-0" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
