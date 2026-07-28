import React from 'react';
import { Ticket, Headphones, Mail, RefreshCw, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 text-zinc-400 text-xs border-t border-zinc-800">
      
      {/* Support & Quick Action Strip */}
      <div className="bg-zinc-900 border-b border-zinc-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <div className="font-bold text-sm text-white">24/7 Customer Care</div>
              <div className="text-[11px] text-zinc-400">Need help with your booking? Contact support anytime</div>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="font-bold text-sm text-white">Resend Confirmation</div>
              <div className="text-[11px] text-zinc-400">Instantly get SMS & Email e-ticket sent again</div>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="font-bold text-sm text-white">100% Safe Payments</div>
              <div className="text-[11px] text-zinc-400">256-bit SSL encrypted transactions & instant refund</div>
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Movies By Language</h4>
            <ul className="space-y-1.5 text-zinc-400">
              <li><a href="#" className="hover:text-white transition">Hindi Movies</a></li>
              <li><a href="#" className="hover:text-white transition">English Movies</a></li>
              <li><a href="#" className="hover:text-white transition">Telugu Movies</a></li>
              <li><a href="#" className="hover:text-white transition">Tamil Movies</a></li>
              <li><a href="#" className="hover:text-white transition">Malayalam Movies</a></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Top Cities</h4>
            <ul className="space-y-1.5 text-zinc-400">
              <li><a href="#" className="hover:text-white transition">Movies in Mumbai</a></li>
              <li><a href="#" className="hover:text-white transition">Movies in Delhi-NCR</a></li>
              <li><a href="#" className="hover:text-white transition">Movies in Bengaluru</a></li>
              <li><a href="#" className="hover:text-white transition">Movies in Hyderabad</a></li>
              <li><a href="#" className="hover:text-white transition">Movies in Chennai</a></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Live Experiences</h4>
            <ul className="space-y-1.5 text-zinc-400">
              <li><a href="#" className="hover:text-white transition">Music Concerts</a></li>
              <li><a href="#" className="hover:text-white transition">Stand-up Comedy</a></li>
              <li><a href="#" className="hover:text-white transition">IPL & Sports Matches</a></li>
              <li><a href="#" className="hover:text-white transition">Theatre Plays</a></li>
              <li><a href="#" className="hover:text-white transition">Workshops & Events</a></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">ShowTix Enterprise</h4>
            <ul className="space-y-1.5 text-zinc-400">
              <li><a href="#" className="hover:text-white transition">List Your Show</a></li>
              <li><a href="#" className="hover:text-white transition">Corporate Booking</a></li>
              <li><a href="#" className="hover:text-white transition">Cinema Advertising</a></li>
              <li><a href="#" className="hover:text-white transition">Gift Cards & Vouchers</a></li>
              <li><a href="#" className="hover:text-white transition">Terms & Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Brand Bottom Banner */}
        <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-red-600 flex items-center justify-center text-white font-black text-xs">
              ST
            </div>
            <span className="font-bold text-white text-sm">SHOWTIX ENTERTAINMENT PLATFORM</span>
          </div>

          <p className="text-[11px] text-zinc-500">
            Copyright 2026 © ShowTix Media Solutions Pvt. Ltd. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};
