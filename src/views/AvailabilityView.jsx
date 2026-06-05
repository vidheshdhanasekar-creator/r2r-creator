import React, { useContext } from 'react';
import { 
  Calendar as CalendarIcon, Clock, AlertTriangle, 
  Palmtree, HelpCircle, Check, Info
} from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function AvailabilityView() {
  const { availability, toggleDateBlocked, toggleVacationMode, updateWorkingHours } = useContext(AppContext);

  // June 2026 Calendar
  const daysInJune = 30;
  const startOffset = 0;

  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const handleDateClick = (dayNum) => {
    const formattedDay = dayNum < 10 ? `0${dayNum}` : dayNum;
    const dateString = `2026-06-${formattedDay}`;
    toggleDateBlocked(dateString);
  };

  const isBlocked = (dayNum) => {
    const formattedDay = dayNum < 10 ? `0${dayNum}` : dayNum;
    const dateString = `2026-06-${formattedDay}`;
    return availability.blockedDates.includes(dateString);
  };

  const handleHoursChange = (type, val) => {
    if (type === 'start') {
      updateWorkingHours(val, availability.workingHours.end);
    } else {
      updateWorkingHours(availability.workingHours.start, val);
    }
  };

  const timeOptions = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', 
    '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight Poppins text-white">
          Availability Settings
        </h1>
        <p className="text-sm text-[#A1A1A1] mt-1 font-medium">
          Set your working hours, block personal calendar dates, or turn on vacation mode.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Calendar Core Card */}
        <div className="lg:col-span-2 card-theme p-6 bg-[#141414] border-white/5">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-brand-primary" />
              <h3 className="font-extrabold text-base md:text-lg text-white">June 2026</h3>
            </div>
            <div className="flex gap-4 text-xs font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-secondary/15 border border-brand-secondary/30" />
                <span className="text-[#A1A1A1]">Available</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-accent/10 border border-brand-accent/30" />
                <span className="text-[#A1A1A1]">Blocked / Off</span>
              </div>
            </div>
          </div>

          {/* Weekday labels */}
          <div className="calendar-grid text-center text-xs font-bold text-slate-500 mb-2 border-b border-white/5 pb-2">
            {weekdays.map(d => <span key={d}>{d}</span>)}
          </div>

          {/* Calendar Day Grid */}
          <div className="calendar-grid">
            {Array.from({ length: startOffset }).map((_, idx) => (
              <div key={`offset-${idx}`} className="aspect-square" />
            ))}

            {daysInJune.toString() && Array.from({ length: daysInJune }).map((_, idx) => {
              const dayNum = idx + 1;
              const blocked = isBlocked(dayNum);
              return (
                <button
                  key={dayNum}
                  onClick={() => handleDateClick(dayNum)}
                  className={`aspect-square rounded-xl md:rounded-20 border flex flex-col items-center justify-center relative group select-none transition-all cursor-pointer ${
                    blocked
                      ? 'bg-brand-accent/10 border-brand-accent/30 text-brand-accent hover:bg-brand-accent/15'
                      : 'bg-[#1A1A1A] border-white/5 text-zinc-300 hover:border-brand-primary/40'
                  }`}
                >
                  <span className="text-sm font-bold">{dayNum}</span>
                  {blocked ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-1" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary mt-1" />
                  )}
                  <span className="absolute -top-6 scale-0 group-hover:scale-100 bg-zinc-800 text-white text-[9px] font-bold px-1.5 py-0.5 rounded transition-transform pointer-events-none z-10 whitespace-nowrap">
                    {blocked ? 'Click to unblock' : 'Click to block'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-start gap-2 mt-6 p-4 bg-[#1A1A1A] rounded-xl border border-white/5 text-xs font-semibold text-[#A1A1A1]">
            <Info className="w-4.5 h-4.5 text-brand-primary shrink-0 mt-0.2" />
            <p className="leading-relaxed">
              Clients booking shoots will not be able to select times on blocked days. Click on any date box above to toggle calendar status.
            </p>
          </div>
        </div>

        {/* Configurations Side Panel */}
        <div className="space-y-6">
          
          {/* Vacation Mode Config */}
          <div className="card-theme p-6 space-y-4 bg-[#141414] border-white/5">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Palmtree className="w-5 h-5 text-brand-warning" />
                <h3 className="font-extrabold text-sm md:text-base text-white">Vacation Mode</h3>
              </div>
              
              {/* Toggle Switch */}
              <button 
                onClick={toggleVacationMode}
                className={`w-11 h-6 rounded-full transition-colors cursor-pointer relative ${
                  availability.vacationMode ? 'bg-brand-primary' : 'bg-zinc-800'
                }`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  availability.vacationMode ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            <p className="text-xs text-[#A1A1A1] leading-relaxed font-semibold">
              Temporarily hide your profile search visibility. You will not receive new booking queries. Current confirmed bookings will remain active.
            </p>

            {availability.vacationMode && (
              <div className="p-3 bg-brand-warning/10 border border-brand-warning/20 text-brand-warning rounded-xl flex items-start gap-2 text-xs font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Profiles in vacation mode display a "Resting" status indicator on search portals.</span>
              </div>
            )}
          </div>

          {/* Working Hours Config */}
          <div className="card-theme p-6 space-y-4 bg-[#141414] border-white/5">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-5 h-5 text-brand-secondary" />
              <h3 className="font-extrabold text-sm md:text-base text-white">Daily Working Hours</h3>
            </div>
            
            <p className="text-xs text-[#A1A1A1] font-semibold">
              Select time windows during which you are open to shooting.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-[#A1A1A1] uppercase mb-1">Start Time</label>
                <select 
                  value={availability.workingHours.start}
                  onChange={(e) => handleHoursChange('start', e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-white/10 bg-[#0B0B0B] text-white outline-none font-bold"
                >
                  {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#A1A1A1] uppercase mb-1">End Time</label>
                <select 
                  value={availability.workingHours.end}
                  onChange={(e) => handleHoursChange('end', e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-white/10 bg-[#0B0B0B] text-white outline-none font-bold"
                >
                  {timeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div className="pt-2">
              <div className="flex items-center justify-between text-xs font-bold text-zinc-300">
                <span>Working Window:</span>
                <span className="text-brand-primary">
                  {availability.workingHours.start} - {availability.workingHours.end}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
