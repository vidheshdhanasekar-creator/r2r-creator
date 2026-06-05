import React, { useContext, useState } from 'react';
import { 
  Sun, Moon, Bell, Shield, Globe, 
  User, Check, AlertTriangle, Key, Heart
} from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function SettingsView() {
  const { theme, toggleTheme } = useContext(AppContext);
  const [lang, setLang] = useState('English');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Preference states
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [showStatus, setShowStatus] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  const handleSavePreferences = () => {
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 1800);
  };

  return (
    <div className="space-y-6 font-sans pb-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight Poppins text-white">
            Portal Settings
          </h1>
          <p className="text-sm text-[#A1A1A1] mt-1 font-medium">
            Manage your dark mode options, notification schedules, and Stripe connection details.
          </p>
        </div>

        {saveSuccess && (
          <div className="flex items-center gap-1.5 bg-brand-success/10 text-brand-success border border-brand-success/20 px-3.5 py-2 rounded-xl text-xs font-bold transition-all">
            <Check className="w-4 h-4" />
            <span>Preferences Saved!</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: UI Styling & Account */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card 1: Theme & Display */}
          <div className="card-theme p-6 md:p-8 space-y-4 bg-[#141414] border-white/5">
            <div className="flex items-center gap-2 mb-1">
              <Sun className="w-5 h-5 text-brand-primary" />
              <h3 className="font-extrabold text-sm md:text-base text-white">Portal Theme Options</h3>
            </div>

            <p className="text-xs text-[#A1A1A1] font-semibold">
              Select your default editor mode layout. Both profiles render with custom layouts.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => { if (theme === 'dark') toggleTheme(); }}
                className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2.5 transition-all cursor-pointer ${
                  theme === 'light'
                    ? 'border-brand-primary bg-brand-primary/5 text-brand-primary font-bold shadow-sm'
                    : 'border-white/10 bg-[#0B0B0B] hover:border-slate-500 text-zinc-300 font-semibold'
                }`}
              >
                <Sun className="w-5 h-5" />
                <span className="text-xs">Light Mode</span>
              </button>

              <button
                onClick={() => { if (theme === 'light') toggleTheme(); }}
                className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2.5 transition-all cursor-pointer ${
                  theme === 'dark'
                    ? 'border-brand-primary bg-brand-primary/5 text-brand-primary font-bold shadow-sm'
                    : 'border-white/10 bg-[#0B0B0B] hover:border-slate-500 text-zinc-300 font-semibold'
                }`}
              >
                <Moon className="w-5 h-5" />
                <span className="text-xs">Dark Mode (Cinematic)</span>
              </button>
            </div>
          </div>

          {/* Card 2: Notification Prefs */}
          <div className="card-theme p-6 md:p-8 space-y-5 bg-[#141414] border-white/5">
            <div className="flex items-center gap-2 mb-1">
              <Bell className="w-5 h-5 text-brand-secondary" />
              <h3 className="font-extrabold text-sm md:text-base text-white">Notification Preferences</h3>
            </div>

            <div className="space-y-4">
              {/* Option 1 */}
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-zinc-200">Email Booking Notifications</h4>
                  <p className="text-[10px] text-[#A1A1A1] mt-0.5">Receive booking offers and request updates via email</p>
                </div>
                <button 
                  onClick={() => setEmailAlerts(!emailAlerts)}
                  className={`w-11 h-6 rounded-full transition-colors cursor-pointer relative ${
                    emailAlerts ? 'bg-brand-primary' : 'bg-zinc-800'
                  }`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    emailAlerts ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              <hr className="border-theme" />

              {/* Option 2 */}
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-zinc-200">Browser Push Notifications</h4>
                  <p className="text-[10px] text-[#A1A1A1] mt-0.5">Alerts when clients send shoot instructions or chat notes</p>
                </div>
                <button 
                  onClick={() => setPushAlerts(!pushAlerts)}
                  className={`w-11 h-6 rounded-full transition-colors cursor-pointer relative ${
                    pushAlerts ? 'bg-brand-primary' : 'bg-zinc-800'
                  }`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    pushAlerts ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>
            </div>

            <button
              onClick={handleSavePreferences}
              className="w-full bg-brand-primary text-white hover:opacity-95 font-bold py-2 px-4 rounded-xl text-xs transition-opacity cursor-pointer shadow-brand-primary/20 shadow-md"
            >
              Save Notification Choices
            </button>
          </div>

        </div>

        {/* Column Right: Privacy, Languages, Payout Setup */}
        <div className="space-y-6">
          
          {/* Card 3: Privacy Settings */}
          <div className="card-theme p-6 space-y-4 bg-[#141414] border-white/5">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-brand-success" />
              <h3 className="font-extrabold text-sm md:text-base text-white">Privacy & Safety</h3>
            </div>

            <div className="space-y-4 text-xs font-semibold text-zinc-300">
              <label className="flex items-center gap-2.5 select-none cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={showStatus} 
                  onChange={() => setShowStatus(!showStatus)}
                  className="rounded text-brand-primary focus:ring-brand-primary bg-[#0B0B0B] border-white/10"
                />
                <span>Show online status on profile</span>
              </label>

              <label className="flex items-center gap-2.5 select-none cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={twoFactor} 
                  onChange={() => setTwoFactor(!twoFactor)}
                  className="rounded text-brand-primary focus:ring-brand-primary bg-[#0B0B0B] border-white/10"
                />
                <span>Require MFA for balance withdraws</span>
              </label>
            </div>
          </div>

          {/* Card 4: Language Settings */}
          <div className="card-theme p-6 space-y-4 bg-[#141414] border-white/5">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#FF8C1A]" />
              <h3 className="font-extrabold text-sm md:text-base text-white">Language Selector</h3>
            </div>

            <div className="space-y-2">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-white/10 bg-[#0B0B0B] text-white outline-none font-bold"
              >
                <option value="English">English (US)</option>
                <option value="Spanish">Spanish (Español)</option>
                <option value="French">French (Français)</option>
                <option value="German">German (Deutsch)</option>
              </select>
            </div>
          </div>

          {/* Card 5: Stripe Integration Info */}
          <div className="card-theme p-6 space-y-3.5 bg-[#1A1A1A] border-white/5">
            <h4 className="text-xs uppercase font-extrabold tracking-wider text-[#A1A1A1]">Stripe Express Account</h4>
            <div className="text-xs font-semibold space-y-2">
              <div className="flex justify-between items-center text-zinc-300">
                <span className="text-[#A1A1A1]">Account status:</span>
                <span className="text-brand-success font-bold">Connected & Verified</span>
              </div>
              <div className="flex justify-between items-center text-zinc-300">
                <span className="text-[#A1A1A1]">Stripe Account ID:</span>
                <span className="font-mono text-brand-secondary">acct_1NJ2Bv...</span>
              </div>
            </div>
            
            <div className="pt-2 border-t border-white/5 flex items-start gap-1.5 text-[10px] text-[#A1A1A1] font-semibold leading-relaxed">
              <AlertTriangle className="w-3.5 h-3.5 text-brand-warning shrink-0" />
              <span>Payments are routed via Stripe Express. To update bank details, proceed to Stripe dashboard directly.</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
