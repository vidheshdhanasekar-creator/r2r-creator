import React, { useContext, useState } from 'react';
import { 
  IndianRupee, Calendar, Flame, Star, 
  ArrowUpRight, AlertCircle, ArrowDownToLine, 
  Wallet, Shield, HelpCircle, Check, ArrowRight
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, 
  XAxis, YAxis, Tooltip, BarChart, Bar 
} from 'recharts';
import { AppContext } from '../context/AppContext';
import AnimatedCounter from '../components/AnimatedCounter';
import BookingDetailsModal from '../components/BookingDetailsModal';

const CHART_DATA = [
  { name: 'Week 1', earnings: 850, shoots: 2 },
  { name: 'Week 2', earnings: 1450, shoots: 3 },
  { name: 'Week 3', earnings: 1100, shoots: 2 },
  { name: 'Week 4', earnings: 2150, shoots: 5 },
  { name: 'Week 5', earnings: 1850, shoots: 4 },
];

export default function DashboardView({ setView }) {
  const { bookings, earnings, withdrawEarnings, reviews, availability } = useContext(AppContext);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawError, setWithdrawError] = useState('');
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);

  // Quick Stats computations
  const activeBookings = bookings.filter(b => b.status === 'Confirmed' || b.status === 'In Progress').length;
  const upcomingShootsCount = bookings.filter(b => b.status === 'Pending').length;
  const averageRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1);

  // Find next upcoming shoot details
  const nextShoot = bookings.find(b => b.status === 'Confirmed');

  const handleWithdrawSubmit = (e) => {
    e.preventDefault();
    const amt = parseFloat(withdrawAmount);
    if (isNaN(amt) || amt <= 0) {
      setWithdrawError('Please enter a valid amount.');
      return;
    }
    if (amt > earnings.balance) {
      setWithdrawError('Insufficient balance.');
      return;
    }

    const ok = withdrawEarnings(amt);
    if (ok) {
      setWithdrawError('');
      setWithdrawSuccess(true);
      setTimeout(() => {
        setWithdrawSuccess(false);
        setWithdrawOpen(false);
        setWithdrawAmount('');
      }, 1800);
    } else {
      setWithdrawError('Withdrawal failed. Try again.');
    }
  };

  const handleBookingClick = (id) => {
    setSelectedBookingId(id);
    setIsDetailsOpen(true);
  };

  return (
    <div className="space-y-6 md:space-y-8 font-sans pb-6">
      
      {/* Welcome & Greetings */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight Poppins text-white">
            Good Morning, Creator 👋
          </h1>
          <p className="text-sm text-[#A1A1A1] mt-1 font-medium">
            Here is what's happening with your portfolio and booking funnel today.
          </p>
        </div>
        
        {availability.vacationMode && (
          <div className="flex items-center gap-2 bg-brand-warning/10 text-brand-warning border border-brand-warning/20 px-4 py-2.5 rounded-xl text-xs font-bold self-start md:self-auto">
            <AlertCircle className="w-4 h-4" />
            <span>Vacation Mode Active (Profile Hidden from Search)</span>
          </div>
        )}
      </div>

      {/* Responsive Stat Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Stat 1: Active Bookings */}
        <div className="card-theme p-4 md:p-6 hover:shadow-md transition-shadow relative overflow-hidden group bg-[#141414] border-white/5">
          <div className="flex justify-between items-center mb-2 md:mb-3">
            <span className="text-xs md:text-sm font-semibold text-[#A1A1A1]">Active Bookings</span>
            <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary">
              <Calendar className="w-4.5 h-4.5" />
            </div>
          </div>
          <p className="text-2xl md:text-3xl font-extrabold tracking-tight text-white Poppins">
            <AnimatedCounter value={activeBookings} />
          </p>
          <span className="text-[10px] md:text-xs font-bold text-brand-success mt-1.5 flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3" />
            <span>+1 new this week</span>
          </span>
        </div>

        {/* Stat 2: Upcoming Shoots */}
        <div className="card-theme p-4 md:p-6 hover:shadow-md transition-shadow relative overflow-hidden group bg-[#141414] border-white/5">
          <div className="flex justify-between items-center mb-2 md:mb-3">
            <span className="text-xs md:text-sm font-semibold text-[#A1A1A1]">Pending Requests</span>
            <div className="w-8 h-8 rounded-lg bg-brand-secondary/10 flex items-center justify-center text-brand-secondary">
              <Flame className="w-4.5 h-4.5" />
            </div>
          </div>
          <p className="text-2xl md:text-3xl font-extrabold tracking-tight text-white Poppins">
            <AnimatedCounter value={upcomingShootsCount} />
          </p>
          <span className="text-[10px] md:text-xs font-bold text-[#A1A1A1] mt-1.5">
            Needs your response
          </span>
        </div>

        {/* Stat 3: Monthly Earnings */}
        <div className="card-theme p-4 md:p-6 hover:shadow-md transition-shadow relative overflow-hidden group bg-[#141414] border-white/5">
          <div className="flex justify-between items-center mb-2 md:mb-3">
            <span className="text-xs md:text-sm font-semibold text-[#A1A1A1]">Gross Monthly</span>
            <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl md:text-3xl font-extrabold tracking-tight text-white Poppins">
            <AnimatedCounter value={earnings.completed} prefix="₹" />
          </p>
          <span className="text-[10px] md:text-xs font-bold text-brand-success mt-1.5 flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3" />
            <span>+14.8% vs last month</span>
          </span>
        </div>

        {/* Stat 4: Rating */}
        <div className="card-theme p-4 md:p-6 hover:shadow-md transition-shadow relative overflow-hidden group bg-[#141414] border-white/5">
          <div className="flex justify-between items-center mb-2 md:mb-3">
            <span className="text-xs md:text-sm font-semibold text-[#A1A1A1]">Creator Rating</span>
            <div className="w-8 h-8 rounded-lg bg-brand-secondary/10 flex items-center justify-center text-brand-secondary">
              <Star className="w-4.5 h-4.5 fill-current" />
            </div>
          </div>
          <p className="text-2xl md:text-3xl font-extrabold tracking-tight text-white Poppins">
            <AnimatedCounter value={averageRating} />
          </p>
          <span className="text-[10px] md:text-xs font-bold text-brand-primary mt-1.5">
            Top 5% videographer rank
          </span>
        </div>
      </div>

      {/* Main Core Layout: Earnings Hero & Next Shoot */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Earnings Highlight Card */}
        <div className="lg:col-span-2 bg-brand-gradient rounded-20 p-6 md:p-8 text-white relative shadow-xl shadow-[#FF6A00]/15 overflow-hidden flex flex-col justify-between min-h-[260px]">
          {/* Subtle background graphics */}
          <div className="absolute right-0 bottom-0 opacity-5 translate-x-1/6 translate-y-1/6 pointer-events-none">
            <Wallet className="w-72 h-72" />
          </div>

          <div>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/80 font-bold">Available Balance</p>
                <h2 className="text-3xl md:text-4xl font-extrabold mt-1 font-sans">
                  ₹<AnimatedCounter value={earnings.balance} />
                </h2>
              </div>
              <button 
                onClick={() => setWithdrawOpen(true)}
                className="bg-white hover:bg-neutral-100 text-brand-primary font-bold px-4 py-2.5 rounded-xl text-xs md:text-sm shadow-md transition-colors flex items-center gap-2 cursor-pointer"
              >
                <ArrowDownToLine className="w-4 h-4" />
                Withdraw Earnings
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/10">
              <div>
                <p className="text-[10px] md:text-xs uppercase tracking-wider text-white/60 font-semibold">Pending Escrow</p>
                <p className="text-lg md:text-xl font-bold mt-0.5">
                  ₹<AnimatedCounter value={earnings.pending} />
                </p>
              </div>
              <div>
                <p className="text-[10px] md:text-xs uppercase tracking-wider text-white/60 font-semibold">Completed Payouts</p>
                <p className="text-lg md:text-xl font-bold mt-0.5">
                  ₹<AnimatedCounter value={earnings.completed} />
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-white/70 mt-6 pt-3 border-t border-white/5">
            <Shield className="w-3.5 h-3.5 text-brand-secondary" />
            <span>Fast instant payouts linked to verified Stripe connection.</span>
          </div>
        </div>

        {/* Upcoming Action Shoot Alert */}
        <div className="card-theme p-6 flex flex-col justify-between bg-[#141414] border-white/5">
          <div>
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs uppercase font-extrabold tracking-widest text-brand-primary bg-brand-primary/10 px-2.5 py-1 rounded-lg">
                Upcoming Shoot
              </span>
              {nextShoot && (
                <span className="text-xs text-[#A1A1A1] font-medium">
                  {nextShoot.date}
                </span>
              )}
            </div>

            {nextShoot ? (
              <div className="space-y-3">
                <h3 className="font-bold text-lg leading-snug text-white">{nextShoot.clientName}</h3>
                <p className="text-sm font-semibold text-brand-secondary">{nextShoot.packageType}</p>
                <div className="space-y-1.5 pt-2">
                  <p className="text-xs text-[#A1A1A1] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#FF8C1A]" />
                    {nextShoot.time}
                  </p>
                  <p className="text-xs text-[#A1A1A1] flex items-center gap-1.5 truncate">
                    <IndianRupee className="w-3.5 h-3.5 text-brand-success shrink-0" />
                    Payout: <span className="font-bold text-white">₹{nextShoot.price}</span>
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-sm text-[#A1A1A1] font-medium">No confirmed upcoming shoots.</p>
                <button 
                  onClick={() => setView('bookings')}
                  className="text-xs text-brand-primary font-bold hover:underline mt-2 inline-flex items-center gap-1 cursor-pointer"
                >
                  Check pending requests <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {nextShoot && (
            <button 
              onClick={() => handleBookingClick(nextShoot.id)}
              className="w-full mt-6 bg-[#1A1A1A] hover:bg-[#222] text-zinc-300 font-bold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer border border-white/5"
            >
              View Shoot Details
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Earnings chart */}
        <div className="lg:col-span-2 card-theme p-6 bg-[#141414] border-white/5">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-base md:text-lg text-white">Earnings Performance</h3>
              <p className="text-xs text-[#A1A1A1] mt-0.5">Track your payout velocity over time.</p>
            </div>
            <div className="flex items-center gap-1.5 bg-[#1A1A1A] px-3 py-1.5 rounded-lg text-xs font-semibold text-[#A1A1A1] border border-white/5">
              <span className="w-2 h-2 rounded-full bg-brand-primary" />
              <span>Weekly Gross</span>
            </div>
          </div>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6A00" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF6A00" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#555555" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#555555" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val}`} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(20, 20, 20, 0.95)', 
                    border: '1px solid rgba(255,255,255,0.08)', 
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }} 
                  formatter={(value) => [`₹${value}`, 'Earnings']}
                />
                <Area type="monotone" dataKey="earnings" stroke="#FF6A00" strokeWidth={2.5} fillOpacity={1} fill="url(#colorEarnings)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Shoots/Bookings Bar Chart */}
        <div className="card-theme p-6 bg-[#141414] border-white/5">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-base md:text-lg text-white">Weekly Shoot Volume</h3>
              <p className="text-xs text-[#A1A1A1] mt-0.5">Completed video sessions count.</p>
            </div>
          </div>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHART_DATA} margin={{ top: 10, right: 10, left: -30, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#555555" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#555555" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(20, 20, 20, 0.95)', 
                    border: '1px solid rgba(255,255,255,0.08)', 
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }} 
                  formatter={(value) => [value, 'Shoots']}
                />
                <Bar dataKey="shoots" fill="#FF8C1A" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* WITHDRAWAL FLOW MODAL */}
      {withdrawOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setWithdrawOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-xs" />
          
          <div className="relative w-full max-w-md card-theme p-6 md:p-8 shadow-2xl z-10 font-sans bg-[#141414] border border-white/5">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg md:text-xl font-bold font-sans text-white">Withdraw Funds</h3>
                <p className="text-xs text-[#A1A1A1] mt-0.5">Transfer balance instantly via Stripe.</p>
              </div>
              <button 
                onClick={() => setWithdrawOpen(false)}
                className="p-1.5 rounded-full bg-[#1A1A1A] hover:bg-[#222] text-[#A1A1A1] transition-colors cursor-pointer"
              >
                <span>✕</span>
              </button>
            </div>

            {withdrawSuccess ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-brand-success/15 text-brand-success flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <h4 className="font-bold text-base text-white">Transfer Completed!</h4>
                <p className="text-xs text-[#A1A1A1]">Your funds have been deposited in your Stripe card.</p>
              </div>
            ) : (
              <form onSubmit={handleWithdrawSubmit} className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-bold text-[#A1A1A1] uppercase">Amount to Withdraw</label>
                    <span className="text-xs font-medium text-[#A1A1A1]">
                      Balance: <span className="font-bold text-white">₹{earnings.balance}</span>
                    </span>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <span className="text-[#FF8C1A] font-bold">₹</span>
                    </div>
                    <input 
                      type="number" 
                      value={withdrawAmount}
                      onChange={(e) => {
                        setWithdrawAmount(e.target.value);
                        setWithdrawError('');
                      }}
                      placeholder="0.00"
                      className="w-full pl-8 pr-12 py-3 rounded-xl border border-white/10 bg-[#0B0B0B] text-base font-bold outline-none text-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                    />
                    <button 
                      type="button"
                      onClick={() => setWithdrawAmount(earnings.balance.toString())}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-xs font-bold text-brand-primary hover:underline"
                    >
                      MAX
                    </button>
                  </div>
                  {withdrawError && (
                    <p className="text-xs text-brand-accent font-bold mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{withdrawError}</span>
                    </p>
                  )}
                </div>

                <div className="flex gap-2">
                  <button 
                    type="button" 
                    onClick={() => setWithdrawAmount('100')}
                    className="flex-1 py-2 rounded-lg bg-[#1A1A1A] hover:bg-[#222] text-xs font-bold text-zinc-300 border border-white/5"
                  >
                    +₹100
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setWithdrawAmount('500')}
                    className="flex-1 py-2 rounded-lg bg-[#1A1A1A] hover:bg-[#222] text-xs font-bold text-zinc-300 border border-white/5"
                  >
                    +₹500
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setWithdrawAmount('1000')}
                    className="flex-1 py-2 rounded-lg bg-[#1A1A1A] hover:bg-[#222] text-xs font-bold text-zinc-300 border border-white/5"
                  >
                    +₹1000
                  </button>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-brand-gradient text-white hover:opacity-95 font-bold py-3 px-4 rounded-xl text-sm shadow-md transition-opacity mt-2 cursor-pointer shadow-brand-primary/20"
                >
                  Initiate Instant Payout
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Booking details modal */}
      <BookingDetailsModal 
        bookingId={selectedBookingId}
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
      />

    </div>
  );
}
