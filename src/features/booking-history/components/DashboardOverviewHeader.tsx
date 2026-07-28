import React from 'react';
import { UserProfileSummary } from '../types/bookingHistory.types';
import { Ticket, CalendarCheck, CheckCircle2, XCircle, Wallet, Crown, ShieldCheck } from 'lucide-react';

interface DashboardOverviewHeaderProps {
  profile: UserProfileSummary;
}

export const DashboardOverviewHeader: React.FC<DashboardOverviewHeaderProps> = ({ profile }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl text-white">
      
      {/* Top Profile Banner */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
        
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-red-500 shadow-xl shrink-0 bg-zinc-950">
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 right-0 p-1 bg-red-600 text-white rounded-tl-lg">
              <Crown className="w-3 h-3" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-white">{profile.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1">
                <Crown className="w-3 h-3 text-amber-400" /> {profile.memberTier}
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">{profile.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-400 font-mono">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Verified CinePass Account</span>
        </div>

      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-4 border-t border-zinc-800/80 text-xs">
        
        {/* Total Bookings */}
        <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 space-y-1">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="font-bold uppercase text-[10px] tracking-wider">Total Orders</span>
            <Ticket className="w-4 h-4 text-red-500" />
          </div>
          <span className="text-xl font-black text-white block">{profile.totalBookingsCount}</span>
        </div>

        {/* Upcoming */}
        <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 space-y-1">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="font-bold uppercase text-[10px] tracking-wider">Upcoming</span>
            <CalendarCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-xl font-black text-emerald-400 block">{profile.upcomingCount}</span>
        </div>

        {/* Completed */}
        <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 space-y-1">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="font-bold uppercase text-[10px] tracking-wider">Completed</span>
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
          </div>
          <span className="text-xl font-black text-blue-400 block">{profile.completedCount}</span>
        </div>

        {/* Cancelled */}
        <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 space-y-1">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="font-bold uppercase text-[10px] tracking-wider">Cancelled</span>
            <XCircle className="w-4 h-4 text-zinc-500" />
          </div>
          <span className="text-xl font-black text-zinc-400 block">{profile.cancelledCount}</span>
        </div>

        {/* Total Spent */}
        <div className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 space-y-1">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="font-bold uppercase text-[10px] tracking-wider">Total Spent</span>
            <Wallet className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-xl font-black text-amber-400 block">₹{profile.totalSpent}</span>
        </div>

      </div>

    </div>
  );
};
