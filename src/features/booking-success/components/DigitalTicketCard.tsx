import React from 'react';
import { Film, MapPin, Calendar, Clock, Ticket, QrCode, CreditCard, ShieldCheck } from 'lucide-react';
import { BookingConfirmationData } from '../types/bookingSuccess.types';

interface DigitalTicketCardProps {
  confirmation: BookingConfirmationData;
}

export const DigitalTicketCard: React.FC<DigitalTicketCardProps> = ({ confirmation }) => {
  return (
    <div className="relative bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl text-white">
      
      {/* Top Header Banner with Poster */}
      <div className="relative p-6 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border-b border-zinc-800/80 flex flex-col sm:flex-row gap-5 items-center sm:items-start">
        
        {/* Event Poster */}
        <div className="w-24 h-36 rounded-2xl overflow-hidden border border-zinc-800 shadow-xl shrink-0 bg-zinc-950">
          <img
            src={confirmation.eventPosterUrl}
            alt={confirmation.eventTitle}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title & Metadata */}
        <div className="flex-1 text-center sm:text-left space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-600/10 border border-red-500/20 text-red-400 text-[10px] font-black uppercase tracking-wider">
            E-Ticket & Entry Pass
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white">{confirmation.eventTitle}</h2>

          <div className="space-y-1 text-xs text-zinc-300">
            <div className="flex items-center justify-center sm:justify-start gap-1.5">
              <MapPin className="w-4 h-4 text-red-500 shrink-0" />
              <span className="font-semibold">{confirmation.cinemaName}</span>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-1.5 text-zinc-400">
              <Film className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{confirmation.screenName}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Show Details Grid */}
      <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-zinc-950/40 text-xs">
        <div className="space-y-1">
          <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider block">Date</span>
          <div className="flex items-center gap-1.5 font-bold text-white">
            <Calendar className="w-3.5 h-3.5 text-red-500" />
            <span>{confirmation.showDate}</span>
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider block">Time</span>
          <div className="flex items-center gap-1.5 font-bold text-white">
            <Clock className="w-3.5 h-3.5 text-red-500" />
            <span>{confirmation.showTime}</span>
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider block">Seats ({confirmation.ticketQuantity})</span>
          <div className="flex items-center gap-1.5 font-mono font-bold text-emerald-400">
            <Ticket className="w-3.5 h-3.5 text-emerald-400" />
            <span>{confirmation.seats.join(', ')}</span>
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider block">Category</span>
          <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold inline-block">
            {confirmation.seatCategory}
          </span>
        </div>
      </div>

      {/* Ticket Cut-Out Notches & Perforation Line */}
      <div className="relative my-2 flex items-center">
        <div className="w-6 h-6 bg-zinc-950 rounded-full border border-zinc-800 -ml-3 z-10" />
        <div className="flex-1 border-t-2 border-dashed border-zinc-800" />
        <div className="w-6 h-6 bg-zinc-950 rounded-full border border-zinc-800 -mr-3 z-10" />
      </div>

      {/* QR Code & Entry Pass Section */}
      <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6 bg-zinc-900">
        
        {/* QR Box */}
        <div className="flex items-center gap-4">
          <div className="p-2.5 bg-white rounded-2xl shadow-xl shrink-0">
            <img
              src={confirmation.qrCodeUrl}
              alt="E-Ticket QR Code"
              className="w-28 h-28 object-contain"
            />
          </div>
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-bold text-white flex items-center justify-center sm:justify-start gap-1">
              <QrCode className="w-4 h-4 text-emerald-400" /> Scan at Turnstile
            </span>
            <p className="text-[11px] text-zinc-400 max-w-xs">
              Presents valid government ID upon entry if requested by cinema usher.
            </p>
            <span className="text-[10px] font-mono text-zinc-500 block">
              Pass ID: {confirmation.bookingId}-GATE
            </span>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="w-full sm:w-auto p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2 text-xs font-mono">
          <div className="flex justify-between items-center gap-4">
            <span className="text-zinc-500">Amount Paid:</span>
            <span className="text-emerald-400 font-bold text-sm">₹{confirmation.amountPaid}</span>
          </div>
          <div className="flex justify-between items-center gap-4">
            <span className="text-zinc-500">Payment Method:</span>
            <span className="text-zinc-300 font-bold text-[11px]">{confirmation.paymentMethod}</span>
          </div>
          <div className="flex justify-between items-center gap-4">
            <span className="text-zinc-500">Txn Ref:</span>
            <span className="text-zinc-400 text-[11px]">{confirmation.transactionId}</span>
          </div>
        </div>

      </div>

      {/* Footer Security Badge */}
      <div className="px-6 py-3 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Verified E-Ticket Signature
        </span>
        <span>Issued: {new Date(confirmation.paidAt).toLocaleTimeString()}</span>
      </div>

    </div>
  );
};
