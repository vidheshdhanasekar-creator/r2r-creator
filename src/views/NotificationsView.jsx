import React, { useContext, useState } from 'react';
import { 
  Bell, Calendar, Clock, Volume2, 
  ShieldCheck, CheckSquare, Trash2, MailOpen 
} from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function NotificationsView() {
  const { 
    notifications, 
    markAllNotificationsRead, 
    clearNotification 
  } = useContext(AppContext);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Booking Updates', 'Reminders', 'Announcements', 'Support'];

  const getCategoryIcon = (type) => {
    switch (type) {
      case 'booking_update': 
        return <Calendar className="w-4 h-4 text-brand-primary" />;
      case 'reminder': 
        return <Clock className="w-4 h-4 text-brand-secondary" />;
      case 'announcement': 
        return <Volume2 className="w-4 h-4 text-brand-warning" />;
      case 'support': 
        return <ShieldCheck className="w-4 h-4 text-brand-success" />;
      default: 
        return <Bell className="w-4 h-4 text-[#A1A1A1]" />;
    }
  };

  const getMappedType = (categoryName) => {
    switch (categoryName) {
      case 'Booking Updates': return 'booking_update';
      case 'Reminders': return 'reminder';
      case 'Announcements': return 'announcement';
      case 'Support': return 'support';
      default: return 'all';
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeCategory === 'All') return true;
    return n.type === getMappedType(activeCategory);
  });

  return (
    <div className="space-y-6 font-sans">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight Poppins text-white">
            Notifications Center
          </h1>
          <p className="text-sm text-[#A1A1A1] mt-1 font-medium">
            Stay updated with booking requests, schedule reminders, and service alerts.
          </p>
        </div>

        <button 
          onClick={markAllNotificationsRead}
          className="text-xs font-bold text-brand-primary hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
        >
          <MailOpen className="w-4 h-4" />
          Mark all as read
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#141414] border border-white/5 w-full overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeCategory === cat
                ? 'bg-[#1A1A1A] text-brand-primary border border-white/5 shadow-sm'
                : 'text-[#A1A1A1] hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Notification Lists */}
      {filteredNotifications.length > 0 ? (
        <div className="space-y-3">
          {filteredNotifications.map((n) => (
            <div 
              key={n.id}
              className={`card-theme p-4 flex gap-4 items-start justify-between relative overflow-hidden transition-all bg-[#141414] border-white/5 ${
                n.read ? 'opacity-50' : 'border-l-4 border-l-brand-primary'
              }`}
            >
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#1A1A1A] flex items-center justify-center shrink-0 border border-white/5">
                  {getCategoryIcon(n.type)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-sm text-white">{n.title}</h4>
                    {!n.read && (
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-ping" />
                    )}
                  </div>
                  <p className="text-xs text-[#A1A1A1] mt-1 font-medium leading-relaxed">
                    {n.message}
                  </p>
                  <span className="text-[10px] text-zinc-500 mt-2 block font-semibold">{n.time}</span>
                </div>
              </div>

              <button 
                onClick={() => clearNotification(n.id)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-brand-accent hover:bg-[#1A1A1A] transition-all cursor-pointer shrink-0"
                title="Dismiss"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="card-theme p-12 text-center max-w-md mx-auto space-y-3 bg-[#141414] border-white/5">
          <p className="text-zinc-400 font-medium text-sm">No notification alerts in "{activeCategory}".</p>
          <button 
            onClick={() => setActiveCategory('All')}
            className="text-xs font-bold text-brand-primary hover:underline cursor-pointer"
          >
            Show all updates
          </button>
        </div>
      )}

    </div>
  );
}
