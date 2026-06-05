import React, { useContext, useState } from 'react';
import { 
  Calendar, MapPin, Clock, IndianRupee, 
  MessageSquare, Navigation, ArrowUpRight, Search
} from 'lucide-react';
import { AppContext } from '../context/AppContext';
import BookingDetailsModal from '../components/BookingDetailsModal';

export default function BookingsView() {
  const { bookings } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const tabs = ['All', 'Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending': return 'bg-brand-warning/10 text-brand-warning border-brand-warning/20';
      case 'Confirmed': return 'bg-brand-primary/10 text-brand-primary border-brand-primary/20';
      case 'In Progress': return 'bg-brand-accent/10 text-brand-accent border-brand-accent/20';
      case 'Completed': return 'bg-brand-success/10 text-brand-success border-brand-success/20';
      case 'Cancelled': return 'bg-neutral-500/10 text-neutral-455 border-neutral-500/20';
      default: return 'bg-zinc-800/20 text-zinc-400 border-zinc-700';
    }
  };

  const filteredBookings = bookings.filter(b => {
    const matchesTab = activeTab === 'All' || b.status === activeTab;
    const matchesSearch = b.clientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.packageType.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleOpenDetails = (id) => {
    setSelectedBookingId(id);
    setIsDetailsOpen(true);
  };

  const handleContact = (name) => {
    alert(`Starting DM thread with ${name}... (Simulated chat message dialog)`);
  };

  const handleNavigate = (location) => {
    alert(`Opening routing vectors for:\n${location}\n(Simulated GPS Navigation mapping)`);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight Poppins text-white">
          My Bookings
        </h1>
        <p className="text-sm text-[#A1A1A1] mt-1 font-medium">
          Manage your shoot calendar, client instructions, and deliverables lifecycle.
        </p>
      </div>

      {/* Search and Tabs Control */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center pt-2">
        {/* Tab Filters */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#141414] border border-white/5 w-full md:w-auto overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#1A1A1A] text-brand-primary border border-white/5 shadow-sm'
                  : 'text-[#A1A1A1] hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search client, package, location..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-white/10 bg-[#141414] text-white outline-none focus:border-brand-primary"
          />
        </div>
      </div>

      {/* Bookings Card List */}
      {filteredBookings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBookings.map((b) => (
            <div 
              key={b.id}
              className="card-theme p-6 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group bg-[#141414] border-white/5"
            >
              {/* Highlight status glow bar for confirmed/in-progress */}
              {b.status === 'In Progress' && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-brand-accent" />
              )}
              {b.status === 'Confirmed' && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-brand-gradient" />
              )}

              <div>
                {/* Header */}
                <div className="flex justify-between items-start mb-4 gap-2">
                  <div>
                    <h3 className="font-extrabold text-base leading-snug group-hover:text-brand-primary transition-colors text-white">
                      {b.packageType}
                    </h3>
                    <p className="text-xs text-[#A1A1A1] mt-0.5 font-medium">Ref: {b.id}</p>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusStyle(b.status)}`}>
                    {b.status}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-6">
                  {/* Client Info */}
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center font-bold text-brand-primary text-xs shrink-0">
                      {b.clientAvatar}
                    </div>
                    <span className="text-sm font-semibold text-zinc-200">{b.clientName}</span>
                  </div>

                  <hr className="border-theme" />

                  {/* Date, Time, Location */}
                  <div className="space-y-2 text-xs font-semibold text-zinc-450">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 shrink-0 text-[#FF8C1A]" />
                      <span>{b.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 shrink-0 text-[#FF8C1A]" />
                      <span>{b.time}</span>
                    </div>
                    <div className="flex items-start gap-2 truncate">
                      <MapPin className="w-4 h-4 shrink-0 text-[#FF8C1A]" />
                      <span className="truncate text-zinc-300">{b.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleContact(b.clientName)}
                    className="flex-1 bg-[#1A1A1A] hover:bg-[#222] text-zinc-300 font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-white/5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Contact
                  </button>
                  <button 
                    onClick={() => handleNavigate(b.location)}
                    className="flex-1 bg-[#1A1A1A] hover:bg-[#222] text-zinc-300 font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-white/5"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Navigate
                  </button>
                </div>
                
                <button 
                  onClick={() => handleOpenDetails(b.id)}
                  className="w-full bg-brand-gradient text-white hover:opacity-95 font-bold py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md transition-opacity cursor-pointer shadow-brand-primary/20"
                >
                  View Details
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="card-theme p-12 text-center max-w-md mx-auto space-y-3 bg-[#141414] border-white/5">
          <p className="text-zinc-400 font-medium text-sm">No bookings found for the "{activeTab}" filter.</p>
          <button 
            onClick={() => { setActiveTab('All'); setSearchQuery(''); }}
            className="text-xs font-bold text-brand-primary hover:underline cursor-pointer"
          >
            Clear active filters
          </button>
        </div>
      )}

      {/* Booking Details Modal */}
      <BookingDetailsModal 
        bookingId={selectedBookingId}
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
      />

    </div>
  );
}
