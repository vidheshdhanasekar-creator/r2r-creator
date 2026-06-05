import React, { useContext, useState } from 'react';
import { 
  IndianRupee, ArrowUpRight, ArrowDownToLine, 
  Wallet, Shield, HelpCircle, Check, AlertCircle, Info, Landmark
} from 'lucide-react';
import { 
  ResponsiveContainer, BarChart, Bar, 
  XAxis, YAxis, Tooltip, Cell 
} from 'recharts';
import { AppContext } from '../context/AppContext';
import AnimatedCounter from '../components/AnimatedCounter';

const PACKAGE_EARNINGS_DATA = [
  { name: 'Cinematic Reel', value: 1650, color: '#FF6A00' },
  { name: 'Gym Promo', value: 1700, color: '#FF8C1A' },
  { name: 'Product Spec', value: 1200, color: '#FF3B00' },
];

export default function EarningsView() {
  const { earnings, withdrawEarnings } = useContext(AppContext);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawError, setWithdrawError] = useState('');
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);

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
      }, 1500);
    } else {
      setWithdrawError('Withdrawal failed. Try again.');
    }
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight Poppins text-white">
          Earnings & Payouts
        </h1>
        <p className="text-sm text-[#A1A1A1] mt-1 font-medium">
          Monitor your revenues, withdrawal logs, and package-wise breakdown analytics.
        </p>
      </div>

      {/* Main Core Balances */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Available Balance Card */}
        <div className="bg-brand-gradient rounded-20 p-6 text-white relative shadow-lg overflow-hidden flex flex-col justify-between shadow-brand-primary/10">
          <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none">
            <Landmark className="w-48 h-48" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-extrabold tracking-wider text-white/70">Withdrawable Balance</span>
            <h2 className="text-3xl font-bold mt-1 font-sans">
              ₹<AnimatedCounter value={earnings.balance} />
            </h2>
          </div>
          <button
            onClick={() => setWithdrawOpen(true)}
            className="w-full mt-6 bg-white hover:bg-neutral-100 text-brand-primary font-bold py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm transition-colors"
          >
            <ArrowDownToLine className="w-4 h-4" />
            Withdraw Balance
          </button>
        </div>

        {/* Pending Escrow */}
        <div className="card-theme p-6 flex flex-col justify-between bg-[#141414] border-white/5">
          <div>
            <span className="text-xs font-bold text-[#A1A1A1] uppercase tracking-wider">Escrow Balance</span>
            <h2 className="text-3xl font-bold mt-1 font-sans text-white">
              ₹<AnimatedCounter value={earnings.pending} />
            </h2>
            <p className="text-xs text-[#A1A1A1] mt-2 leading-relaxed">
              Secured in escrow, credited immediately upon project deliverables completion.
            </p>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-brand-primary mt-4">
            <Info className="w-3.5 h-3.5" />
            <span>Updates dynamically on shoot checklist progress</span>
          </div>
        </div>

        {/* Total Gross Completed */}
        <div className="card-theme p-6 flex flex-col justify-between bg-[#141414] border-white/5">
          <div>
            <span className="text-xs font-bold text-[#A1A1A1] uppercase tracking-wider">Gross Lifetime</span>
            <h2 className="text-3xl font-bold mt-1 font-sans text-white">
              ₹<AnimatedCounter value={earnings.completed} />
            </h2>
            <p className="text-xs text-[#A1A1A1] mt-2 leading-relaxed">
              Total earnings processed across completed booking listings on platform.
            </p>
          </div>
          <span className="text-[10px] md:text-xs font-bold text-brand-success mt-4 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>No commission splits (100% payout rate)</span>
          </span>
        </div>

      </div>

      {/* Analytics chart and Withdrawal log */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Transaction list */}
        <div className="lg:col-span-2 card-theme p-6 bg-[#141414] border-white/5">
          <h3 className="font-extrabold text-sm md:text-base mb-4 text-white">Payout Transaction History</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-[10px] font-extrabold text-[#A1A1A1] uppercase tracking-wider">
                  <th className="py-3 px-1">Payout ID</th>
                  <th className="py-3 px-1">Date</th>
                  <th className="py-3 px-1">Method</th>
                  <th className="py-3 px-1">Status</th>
                  <th className="py-3 px-1 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs font-semibold">
                {earnings.withdrawals.map((w) => (
                  <tr key={w.id} className="hover:bg-[#1A1A1A]/50 transition-colors">
                    <td className="py-3 px-1 font-mono text-zinc-550">{w.id}</td>
                    <td className="py-3 px-1 text-zinc-400">{w.date}</td>
                    <td className="py-3 px-1 text-zinc-400">{w.method}</td>
                    <td className="py-3 px-1">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-brand-success/10 text-brand-success border border-brand-success/20">
                        {w.status}
                      </span>
                    </td>
                    <td className="py-3 px-1 text-right font-extrabold text-white">₹{w.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Breakdown */}
        <div className="card-theme p-6 bg-[#141414] border-white/5">
          <h3 className="font-extrabold text-sm md:text-base mb-2 text-white">Package Distribution</h3>
          <p className="text-xs text-[#A1A1A1] mb-6 font-semibold">Earnings composition by package type.</p>
          
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PACKAGE_EARNINGS_DATA} layout="vertical" margin={{ top: 0, right: 10, left: -10, bottom: 0 }}>
                <XAxis type="number" stroke="#555555" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="#555555" fontSize={11} tickLine={false} axisLine={false} />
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
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {PACKAGE_EARNINGS_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 mt-4">
            {PACKAGE_EARNINGS_DATA.map((p, i) => (
              <div key={i} className="flex justify-between items-center text-xs font-semibold">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="text-zinc-400">{p.name}</span>
                </div>
                <span className="font-extrabold text-white">₹{p.value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Withdrawal modal */}
      {withdrawOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setWithdrawOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-xs" />
          
          <div className="relative w-full max-w-md card-theme p-6 md:p-8 shadow-2xl z-10 font-sans bg-[#141414] border border-white/5">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg md:text-xl font-bold font-sans text-white">Withdraw Funds</h3>
                <p className="text-xs text-[#A1A1A1] mt-0.5">Transfer balance instantly via Stripe.</p>
              </div>
              <button onClick={() => setWithdrawOpen(false)} className="text-[#A1A1A1]">✕</button>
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
                    <input 
                      type="number" 
                      value={withdrawAmount}
                      onChange={(e) => {
                        setWithdrawAmount(e.target.value);
                        setWithdrawError('');
                      }}
                      placeholder="0.00"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-[#0B0B0B] text-base font-bold outline-none text-white focus:border-brand-primary"
                    />
                    <button 
                      type="button"
                      onClick={() => setWithdrawAmount(earnings.balance.toString())}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-brand-primary hover:underline"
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

                <button 
                  type="submit"
                  className="w-full bg-brand-gradient text-white hover:opacity-95 font-bold py-3 px-4 rounded-xl text-sm shadow-md transition-opacity cursor-pointer shadow-brand-primary/20"
                >
                  Initiate Instant Payout
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
