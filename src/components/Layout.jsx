import React, { useState, useContext } from 'react';
import { 
  Home, Calendar, Image, DollarSign, Star, 
  Bell, User, Settings, Menu, ChevronLeft, 
  ChevronRight, Plus, X, ShieldAlert, Globe, 
  Share2, ShieldCheck, Sun, Moon
} from 'lucide-react';
import { AppContext } from '../context/AppContext';
import Logo from './Logo';

export default function Layout({ children, currentView, setView }) {
  const { theme, toggleTheme, notifications, profile } = useContext(AppContext);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  
  // Count unread notifications
  const unreadNotifCount = notifications.filter(n => !n.read).length;

  const desktopMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'bookings', label: 'My Bookings', icon: Calendar },
    { id: 'portfolio', label: 'Portfolio', icon: Image },
    { id: 'availability', label: 'Availability', icon: Calendar },
    { id: 'earnings', label: 'Earnings', icon: DollarSign },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifCount },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const mobileMenuItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'portfolio', label: 'Portfolio', icon: Image },
    { id: 'earnings', label: 'Earnings', icon: DollarSign },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const handleQuickAction = (targetView) => {
    setView(targetView);
    setShowQuickActions(false);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0B0B0B] text-white transition-colors duration-200">
      
      {/* ======================================================== */}
      {/* DESKTOP FLOATING SIDEBAR                                 */}
      {/* ======================================================== */}
      <aside 
        className={`hidden md:flex flex-col border border-theme bg-[#141414]/90 backdrop-blur-md shrink-0 transition-all duration-300 relative my-4 ml-4 rounded-3xl ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {/* Toggle Button */}
        <button 
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="absolute -right-3 top-6 w-6 h-6 rounded-full border border-theme bg-[#1A1A1A] text-slate-400 hover:text-white flex items-center justify-center shadow-md z-20 cursor-pointer"
        >
          {sidebarCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>

        {/* Logo Section */}
        <div className={`p-5 flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
          {sidebarCollapsed ? (
            <div className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center font-bold text-white shadow-md shadow-brand-primary/20">
              R2R
            </div>
          ) : (
            <Logo />
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {desktopMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-150 group cursor-pointer relative ${
                  isActive 
                    ? 'bg-brand-gradient text-white shadow-lg shadow-brand-primary/25 font-bold' 
                    : 'text-[#A1A1A1] hover:text-white hover:bg-[#1A1A1A]'
                }`}
              >
                {/* Modern Left Indicator Pill */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-5 bg-white rounded-r-full" />
                )}
                <Icon className={`w-5.5 h-5.5 shrink-0 transition-transform ${
                  isActive ? 'scale-110' : 'group-hover:scale-105'
                }`} />
                {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                {!sidebarCollapsed && item.badge > 0 && (
                  <span className="ml-auto bg-brand-accent text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                    {item.badge}
                  </span>
                )}
                {sidebarCollapsed && item.badge > 0 && (
                  <span className="absolute right-2 top-2 bg-brand-accent text-white text-[8px] font-bold px-1 py-0.2 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Profile Footer */}
        <div className={`p-4 border-t border-theme flex flex-col gap-3 bg-[#1A1A1A]/35 rounded-b-3xl ${sidebarCollapsed ? 'items-center' : ''}`}>
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3">
              <div className="relative">
                <img 
                  src={profile.avatar} 
                  alt={profile.name} 
                  className="w-10 h-10 rounded-xl object-cover ring-2 ring-brand-primary/10"
                />
                {profile.verified && (
                  <div className="absolute -bottom-1 -right-1 bg-brand-primary text-white p-0.5 rounded-full ring-2 ring-[#141414]">
                    <ShieldCheck className="w-2.5 h-2.5" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{profile.name}</p>
                <p className="text-xs text-[#A1A1A1] truncate">{profile.title}</p>
              </div>
            </div>
          )}

          {/* Mode Toggle */}
          <div className={`w-full flex ${sidebarCollapsed ? 'flex-col items-center gap-2' : 'justify-between items-center'}`}>
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-[#1A1A1A] hover:bg-[#222222] text-[#A1A1A1] hover:text-white transition-colors cursor-pointer"
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            {!sidebarCollapsed && (
              <span className="text-[10px] font-semibold text-slate-500 font-sans tracking-wide uppercase">
                v1.0.0
              </span>
            )}
          </div>
        </div>
      </aside>

      {/* ======================================================== */}
      {/* MOBILE FLOATING HEADER & VIEWS FRAME                     */}
      {/* ======================================================== */}
      <div className="flex-1 flex flex-col min-w-0 pb-24 md:pb-0">
        
        {/* Floating Mobile Header */}
        <header className="md:hidden flex items-center justify-between px-5 py-3 border border-theme bg-[#141414]/90 backdrop-blur-md sticky top-3 z-30 mx-4 rounded-2xl shadow-lg">
          <Logo />
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-[#1A1A1A] text-[#A1A1A1] transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>
            <button 
              onClick={() => setView('notifications')}
              className="p-2 rounded-xl bg-[#1A1A1A] text-[#A1A1A1] relative transition-colors"
            >
              <Bell className="w-4.5 h-4.5" />
              {unreadNotifCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-brand-accent rounded-full ring-2 ring-[#141414]" />
              )}
            </button>
          </div>
        </header>

        {/* Main View Area */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full overflow-y-auto glow-radial-orange">
          {children}
        </main>
      </div>

      {/* ======================================================== */}
      {/* MOBILE FLOATING BOTTOM DOCK                              */}
      {/* ======================================================== */}
      <nav className="md:hidden fixed bottom-4 left-4 right-4 h-16 border border-theme bg-[#141414]/90 backdrop-blur-md flex justify-around items-center px-4 z-40 shadow-2xl rounded-2xl">
        {mobileMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-150 relative ${
                isActive ? 'text-brand-primary scale-105' : 'text-[#A1A1A1]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[9px] font-bold font-sans mt-1">{item.label}</span>
              {isActive && (
                <span className="absolute bottom-1 w-1 h-1 bg-brand-primary rounded-full" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Floating Action Button (FAB) positioned relative to the floating dock */}
      <button 
        onClick={() => setShowQuickActions(true)}
        className="md:hidden fixed bottom-24 right-6 w-12 h-12 rounded-full bg-brand-gradient text-white flex items-center justify-center shadow-lg shadow-brand-primary/30 border border-white/10 cursor-pointer hover:scale-105 transition-transform z-45"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* ======================================================== */}
      {/* QUICK ACTIONS DRAWER (MOBILE BOTTOM SHEET)               */}
      {/* ======================================================== */}
      {showQuickActions && (
        <div className="md:hidden fixed inset-0 z-50 flex items-end justify-center">
          {/* Backdrop */}
          <div 
            onClick={() => setShowQuickActions(false)} 
            className="absolute inset-0 bg-black/75 backdrop-blur-xs"
          />
          {/* Bottom Sheet */}
          <div className="relative w-full bg-[#141414] rounded-t-3xl p-6 shadow-2xl z-10 max-h-[80vh] overflow-y-auto border-t border-theme">
            {/* Sheet Handle */}
            <div className="w-12 h-1.5 rounded-full bg-zinc-800 mx-auto mb-5" />
            
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold font-sans text-white">Quick Actions</h3>
              <button 
                onClick={() => setShowQuickActions(false)}
                className="p-1.5 rounded-full bg-[#1A1A1A] text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => handleQuickAction('bookings')}
                className="p-4 rounded-20 bg-[#1A1A1A]/40 border border-theme text-left hover:bg-[#1A1A1A]/80 transition-colors"
              >
                <Calendar className="w-6 h-6 text-brand-primary mb-2" />
                <p className="font-bold text-sm">View Bookings</p>
                <p className="text-xs text-[#A1A1A1] mt-0.5">Accept requests</p>
              </button>

              <button 
                onClick={() => handleQuickAction('portfolio')}
                className="p-4 rounded-20 bg-[#1A1A1A]/40 border border-theme text-left hover:bg-[#1A1A1A]/80 transition-colors"
              >
                <Plus className="w-6 h-6 text-brand-secondary mb-2" />
                <p className="font-bold text-sm">Upload Media</p>
                <p className="text-xs text-[#A1A1A1] mt-0.5">Post work to portfolio</p>
              </button>

              <button 
                onClick={() => handleQuickAction('availability')}
                className="p-4 rounded-20 bg-[#1A1A1A]/40 border border-theme text-left hover:bg-[#1A1A1A]/80 transition-colors"
              >
                <Calendar className="w-6 h-6 text-brand-accent mb-2" />
                <p className="font-bold text-sm">Block Dates</p>
                <p className="text-xs text-[#A1A1A1] mt-0.5">Update availability</p>
              </button>

              <button 
                onClick={() => handleQuickAction('profile')}
                className="p-4 rounded-20 bg-[#1A1A1A]/40 border border-theme text-left hover:bg-[#1A1A1A]/80 transition-colors"
              >
                <User className="w-6 h-6 text-emerald-500 mb-2" />
                <p className="font-bold text-sm">Edit Profile</p>
                <p className="text-xs text-[#A1A1A1] mt-0.5">Update equipment/bio</p>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
