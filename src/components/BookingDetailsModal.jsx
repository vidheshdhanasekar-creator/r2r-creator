import React, { useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, MapPin, Calendar, Clock, IndianRupee, 
  Camera, CheckSquare, ListChecks, Upload, 
  Play, CheckCircle2, MessageSquare, Navigation, Check
} from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function BookingDetailsModal({ bookingId, isOpen, onClose }) {
  const { 
    bookings, 
    acceptBooking, 
    startShoot, 
    uploadContent, 
    markCompleted 
  } = useContext(AppContext);

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const booking = bookings.find(b => b.id === bookingId);

  // Reset states
  useEffect(() => {
    if (isOpen) {
      setUploading(false);
      setUploadProgress(0);
      setUploadSuccess(false);
    }
  }, [isOpen, bookingId]);

  if (!booking) return null;

  const handleStartUpload = () => {
    setUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          setUploadSuccess(true);
          uploadContent(booking.id);
          return 100;
        }
        return prev + 20;
      });
    }, 300);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-brand-warning/10 text-brand-warning border-brand-warning/20';
      case 'Confirmed': return 'bg-brand-primary/10 text-brand-primary border-brand-primary/20';
      case 'In Progress': return 'bg-brand-accent/10 text-brand-accent border-brand-accent/20';
      case 'Completed': return 'bg-brand-success/10 text-brand-success border-brand-success/20';
      case 'Cancelled': return 'bg-neutral-500/10 text-neutral-400 border-neutral-500/20';
      default: return 'bg-zinc-800 text-zinc-400 border-zinc-700';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div 
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto card-theme p-6 md:p-8 shadow-2xl z-10 font-sans bg-[#141414] border border-[#222]"
          >
            {/* Header */}
            <div className="flex justify-between items-start gap-4 mb-6">
              <div>
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(booking.status)} mb-2`}>
                  {booking.status}
                </span>
                <h2 className="text-xl md:text-2xl font-bold font-sans tracking-tight text-white">
                  {booking.packageType}
                </h2>
                <p className="text-sm text-[#A1A1A1] font-medium mt-0.5">
                  Booking Reference: <span className="font-mono text-[#FF8C1A] font-semibold">{booking.id}</span>
                </p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-xl bg-[#1A1A1A] hover:bg-[#222] text-[#A1A1A1] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <hr className="border-theme mb-6" />

            {/* Content Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Left Column: Shoot Specs */}
              <div className="space-y-5">
                {/* Client Profile */}
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-[#A1A1A1] mb-2">
                    Client Details
                  </h4>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center font-bold text-brand-primary text-sm">
                      {booking.clientAvatar}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{booking.clientName}</p>
                      <button className="flex items-center gap-1.5 text-xs text-brand-primary font-medium hover:underline mt-0.5">
                        <MessageSquare className="w-3.5 h-3.5" />
                        Chat with Client
                      </button>
                    </div>
                  </div>
                </div>

                {/* Date & Time */}
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-[#A1A1A1] mb-2">
                    Date & Time
                  </h4>
                  <div className="space-y-1.5 text-zinc-300">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4.5 h-4.5 text-[#FF8C1A]" />
                      <span className="font-medium">{booking.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4.5 h-4.5 text-[#FF8C1A]" />
                      <span className="font-medium">{booking.time}</span>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-[#A1A1A1] mb-2">
                    Location
                  </h4>
                  <div className="flex items-start gap-2 text-sm mb-1.5 text-zinc-300">
                    <MapPin className="w-4.5 h-4.5 text-[#FF8C1A] shrink-0 mt-0.5" />
                    <span className="font-medium leading-relaxed">{booking.location}</span>
                  </div>
                  <button className="flex items-center gap-1.5 text-xs text-brand-secondary font-medium hover:underline">
                    <Navigation className="w-3.5 h-3.5" />
                    Open in Maps / Get Directions
                  </button>
                </div>

                {/* Earnings */}
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-[#A1A1A1] mb-1">
                    Payout Rate
                  </h4>
                  <div className="flex items-center text-lg font-bold text-white">
                    <IndianRupee className="w-4 h-4 text-brand-success mr-1" />
                    <span>{booking.price}</span>
                    <span className="text-xs font-normal text-[#A1A1A1] ml-1.5">(100% Creator Payout)</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Requirements & Deliverables */}
              <div className="space-y-5">
                {/* Shoot Instructions */}
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-[#A1A1A1] mb-1.5">
                    Shoot Instructions
                  </h4>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {booking.instructions}
                  </p>
                </div>

                {/* Equipment Check */}
                {booking.requirements.length > 0 && (
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-wider text-[#A1A1A1] mb-2 flex items-center gap-1.5">
                      <Camera className="w-4 h-4 text-brand-primary" />
                      Required Gear Check
                    </h4>
                    <ul className="grid grid-cols-1 gap-1.5">
                      {booking.requirements.map((req, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs font-medium text-zinc-300 bg-[#1A1A1A] px-2.5 py-1.5 rounded-lg border border-white/5">
                          <CheckSquare className="w-3.5 h-3.5 text-brand-primary" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Deliverables Checklist */}
                {booking.deliverables.length > 0 && (
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-wider text-[#A1A1A1] mb-2 flex items-center gap-1.5">
                      <ListChecks className="w-4 h-4 text-brand-secondary" />
                      Deliverables Checklist
                    </h4>
                    <ul className="space-y-1.5">
                      {booking.deliverables.map((del, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-zinc-350">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-secondary shrink-0" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Stage Actions */}
            <div className="p-5 rounded-20 bg-[#1A1A1A]/40 border border-theme">
              <h4 className="font-bold text-sm text-zinc-200 mb-3">
                Shoot Stage & Content Workflow
              </h4>

              <div className="flex flex-wrap gap-3">
                {booking.status === 'Pending' && (
                  <button 
                    onClick={() => acceptBooking(booking.id)}
                    className="flex-1 min-w-[150px] bg-brand-gradient hover:opacity-90 text-white font-bold py-2.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm cursor-pointer shadow-brand-primary/20"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5" />
                    Accept Booking Request
                  </button>
                )}

                {booking.status === 'Confirmed' && (
                  <button 
                    onClick={() => startShoot(booking.id)}
                    className="flex-1 min-w-[150px] bg-brand-gradient hover:opacity-90 text-white font-bold py-2.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm cursor-pointer shadow-brand-primary/20"
                  >
                    <Play className="w-4.5 h-4.5" />
                    Start Shoot (Mark In Progress)
                  </button>
                )}

                {booking.status === 'In Progress' && !uploadSuccess && (
                  <div className="w-full space-y-4">
                    {uploading ? (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-brand-primary animate-pulse">Uploading cinematic clips...</span>
                          <span className="font-mono text-zinc-400">{uploadProgress}%</span>
                        </div>
                        <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${uploadProgress}%` }}
                            className="h-full bg-brand-gradient"
                          />
                        </div>
                      </div>
                    ) : (
                      <button 
                        onClick={handleStartUpload}
                        className="w-full bg-brand-gradient hover:opacity-90 text-white font-bold py-2.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm cursor-pointer shadow-brand-primary/20"
                      >
                        <Upload className="w-4.5 h-4.5" />
                        Upload Deliverables (Simulated)
                      </button>
                    )}
                  </div>
                )}

                {booking.status === 'In Progress' && uploadSuccess && (
                  <button 
                    onClick={() => {
                      markCompleted(booking.id);
                      onClose();
                    }}
                    className="w-full bg-brand-gradient hover:opacity-90 text-white font-bold py-2.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm cursor-pointer shadow-brand-primary/20"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5" />
                    Mark Deliverables Completed
                  </button>
                )}

                {booking.status === 'Completed' && (
                  <div className="flex items-center gap-2 text-brand-success font-semibold text-sm">
                    <Check className="w-5 h-5 bg-brand-success/15 p-0.5 rounded-full" />
                    This shoot was completed successfully. Funds credited to balance.
                  </div>
                )}

                {booking.status === 'Cancelled' && (
                  <div className="text-brand-accent font-semibold text-sm">
                    This booking request was cancelled.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
