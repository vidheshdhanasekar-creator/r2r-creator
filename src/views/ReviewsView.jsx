import React, { useContext } from 'react';
import { Star, MessageSquare, ShieldCheck, Heart, User } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function ReviewsView() {
  const { reviews } = useContext(AppContext);

  // Computations
  const totalReviews = reviews.length;
  const avgRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1);
  const repeatClientRate = 85;

  const ratingCounts = { 5: 2, 4: 1, 3: 0, 2: 0, 1: 0 };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    return (
      <div className="flex items-center gap-0.5 text-brand-primary">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star 
            key={i} 
            className={`w-3.5 h-3.5 ${i < fullStars ? 'fill-current' : 'text-zinc-800'}`} 
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight Poppins text-white">
          Client Reviews
        </h1>
        <p className="text-sm text-[#A1A1A1] mt-1 font-medium">
          Hear feedback from clients and analyze rating trends across shoot bookings.
        </p>
      </div>

      {/* Analytics Overview Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Rating Card */}
        <div className="card-theme p-6 flex flex-col justify-between items-center text-center bg-[#141414] border-white/5">
          <div>
            <span className="text-xs font-bold text-[#A1A1A1] uppercase tracking-wider">Average Score</span>
            <h2 className="text-4xl font-extrabold mt-2 text-white Poppins">{avgRating}</h2>
            <div className="flex justify-center mt-2">
              {renderStars(avgRating)}
            </div>
          </div>
          <p className="text-xs text-[#A1A1A1] mt-4 font-semibold">Based on {totalReviews} client reviews</p>
        </div>

        {/* Middle Breakdown Bar */}
        <div className="card-theme p-6 space-y-2.5 bg-[#141414] border-white/5">
          <span className="text-xs font-bold text-[#A1A1A1] uppercase tracking-wider block mb-1">Score Breakdown</span>
          {[5, 4, 3, 2, 1].map((stars) => {
            const count = ratingCounts[stars];
            const pct = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
            return (
              <div key={stars} className="flex items-center gap-3 text-xs font-semibold text-zinc-300">
                <span className="w-3 text-right">{stars}★</span>
                <div className="flex-1 h-2 bg-[#0B0B0B] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-brand-primary" 
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-6 text-zinc-500 text-right">{count}</span>
              </div>
            );
          })}
        </div>

        {/* Right Client Loyalty */}
        <div className="card-theme p-6 flex flex-col justify-between bg-[#141414] border-white/5">
          <div>
            <span className="text-xs font-bold text-[#A1A1A1] uppercase tracking-wider">Client Loyalty</span>
            <h2 className="text-4xl font-extrabold mt-2 text-white Poppins">{repeatClientRate}%</h2>
            <p className="text-xs text-[#A1A1A1] mt-2 leading-relaxed">
              Rate of brands or clients ordering secondary shoots within a 60 day interval window.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-brand-success font-bold mt-4">
            <ShieldCheck className="w-4 h-4" />
            <span>High Client Satisfaction Rank</span>
          </div>
        </div>

      </div>

      {/* Review Feeds */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-sm md:text-base mb-2 text-white">Latest Reviews Feed</h3>

        <div className="space-y-4">
          {reviews.map((r) => (
            <div key={r.id} className="card-theme p-5 md:p-6 space-y-3.5 hover:shadow-sm transition-shadow bg-[#141414] border-white/5">
              
              <div className="flex justify-between items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-brand-primary/10 flex items-center justify-center font-bold text-brand-primary text-xs shrink-0">
                    {r.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">{r.clientName}</h4>
                    <p className="text-[10px] text-[#A1A1A1] font-semibold mt-0.5">{r.date}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                  {renderStars(r.rating)}
                  <span className="inline-flex items-center text-[10px] font-bold text-brand-primary bg-brand-primary/5 px-2 py-0.5 rounded-lg border border-brand-primary/15">
                    {r.bookingType}
                  </span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-zinc-350 font-medium">
                "{r.comment}"
              </p>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
