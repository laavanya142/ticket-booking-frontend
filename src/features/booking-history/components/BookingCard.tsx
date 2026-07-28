import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Film,
  MapPin,
  Calendar,
  Clock,
  Ticket,
  Eye,
  Download,
  Share2,
  CalendarPlus,
  RotateCcw,
  XCircle,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { UserBookingItem } from '../types/bookingHistory.types';
import { useDownloadTicketMutation, useRebookEventMutation } from '../hooks/useBookingHistoryQuery';

interface BookingCardProps {
  booking: UserBookingItem;
  onRequestCancel: (booking: UserBookingItem) => void;
  onShowToast: (msg: string) => void;
}

export const BookingCard: React.FC<BookingCardProps> = ({
  booking,
  onRequestCancel,
  onShowToast,
}) => {
  const navigate = useNavigate();
  const downloadMutation = useDownloadTicketMutation();
  const rebookMutation = useRebookEventMutation();

  const handleViewTicket = () => {
    navigate(`/events/${booking.eventId}/success?bookingId=${booking.id}`);
  };

  const handleDownload = async () => {
    try {
      const res = await downloadMutation.mutateAsync(booking.id);
      onShowToast(`Downloading pass PDF for ${booking.id}...`);
      
      const link = document.createElement('a');
      link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(`BOOKING PASS\nID: ${booking.id}\nMovie: ${booking.eventTitle}\nCinema: ${booking.cinemaName}`);
      link.download = res.filename;
      link.click();
    } catch {
      onShowToast('Download failed. Please try again.');
    }
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/events/${booking.eventId}/success?bookingId=${booking.id}`;
    if (navigator.share) {
      await navigator.share({
        title: `Ticket for ${booking.eventTitle}`,
        text: `My movie ticket for ${booking.eventTitle} at ${booking.cinemaName}`,
        url,
      });
    } else {
      await navigator.clipboard.writeText(url);
      onShowToast('Ticket pass link copied to clipboard!');
    }
  };

  const handleCalendar = () => {
    const text = `Movie: ${booking.eventTitle} @ ${booking.cinemaName}`;
    window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(text)}`, '_blank');
    onShowToast('Opening Google Calendar...');
  };

  const handleBookAgain = async () => {
    try {
      const res = await rebookMutation.mutateAsync(booking.eventId);
      navigate(res.targetRoute || `/events/${booking.eventId}`);
    } catch {
      navigate(`/events/${booking.eventId}`);
    }
  };

  // Status badges
  const renderStatusBadge = () => {
    if (booking.status === 'upcoming') {
      return (
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
          <Calendar className="w-3 h-3" /> Confirmed Upcoming
        </span>
      );
    }
    if (booking.status === 'completed') {
      return (
        <span className="px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" /> Attended / Completed
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
        <XCircle className="w-3 h-3" /> Cancelled & Refunded
      </span>
    );
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700/80 rounded-3xl p-5 sm:p-6 space-y-4 text-white shadow-xl transition-all">
      
      {/* Top Bar: Booking ID + Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-zinc-500 font-mono">Ref ID:</span>
          <span className="font-mono font-bold text-xs text-white bg-zinc-950 px-2.5 py-0.5 rounded-lg border border-zinc-800">
            {booking.id}
          </span>
        </div>
        {renderStatusBadge()}
      </div>

      {/* Main Content Info: Poster + Event Details */}
      <div className="flex flex-col sm:flex-row items-start gap-4">
        
        <div className="w-20 h-28 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 shrink-0">
          <img
            src={booking.eventPosterUrl}
            alt={booking.eventTitle}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 space-y-2 min-w-0">
          <h3 className="font-black text-base sm:text-lg text-white leading-snug">{booking.eventTitle}</h3>

          <div className="space-y-1 text-xs text-zinc-300">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-red-500 shrink-0" />
              <span className="truncate">{booking.cinemaName}</span>
            </div>
            <div className="flex items-center gap-1.5 text-zinc-400">
              <Film className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{booking.screenName}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 pt-1">
            <div className="flex items-center gap-1 text-white font-semibold">
              <Calendar className="w-3.5 h-3.5 text-red-500" />
              <span>{booking.showDate}</span>
            </div>
            <div className="flex items-center gap-1 text-white font-semibold">
              <Clock className="w-3.5 h-3.5 text-red-500" />
              <span>{booking.showTime}</span>
            </div>
            <div className="flex items-center gap-1 font-mono text-emerald-400 font-bold">
              <Ticket className="w-3.5 h-3.5 text-emerald-400" />
              <span>{booking.seats.join(', ')} ({booking.ticketQuantity} Seats)</span>
            </div>
          </div>
        </div>

        {/* Amount Paid Block */}
        <div className="sm:text-right shrink-0 border-t sm:border-t-0 border-zinc-800 pt-2 sm:pt-0 w-full sm:w-auto flex sm:flex-col justify-between sm:justify-start items-center sm:items-end">
          <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold block">Paid Amount</span>
          <span className="text-lg font-black text-emerald-400">₹{booking.totalAmountPaid}</span>
          <span className="text-[10px] text-zinc-500 font-mono block mt-0.5">{booking.paymentMethod}</span>
        </div>

      </div>

      {/* Cancellation info banner if status === 'cancelled' */}
      {booking.status === 'cancelled' && (
        <div className="p-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-400 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Refund processed to payment source</span>
          </div>
          <span className="font-mono text-emerald-400 font-bold">
            ₹{booking.cancellationRefundAmount || Math.round(booking.totalAmountPaid * 0.85)}
          </span>
        </div>
      )}

      {/* Action Buttons Toolbar */}
      <div className="pt-3 border-t border-zinc-800 flex flex-wrap items-center justify-end gap-2 text-xs">
        
        {booking.status === 'upcoming' && (
          <>
            <button
              onClick={handleViewTicket}
              className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md shadow-red-600/20"
            >
              <Eye className="w-3.5 h-3.5" /> View Ticket Pass
            </button>
            <button
              onClick={handleDownload}
              className="px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> PDF
            </button>
            <button
              onClick={handleShare}
              className="px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" /> Share
            </button>
            <button
              onClick={handleCalendar}
              className="px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <CalendarPlus className="w-3.5 h-3.5" /> Calendar
            </button>
            <button
              onClick={() => onRequestCancel(booking)}
              className="px-3 py-2 rounded-xl bg-zinc-950 border border-red-900/50 hover:bg-red-950/40 text-red-400 font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <XCircle className="w-3.5 h-3.5" /> Cancel
            </button>
          </>
        )}

        {booking.status === 'completed' && (
          <>
            <button
              onClick={handleViewTicket}
              className="px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" /> View Ticket
            </button>
            <button
              onClick={handleDownload}
              className="px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Download PDF
            </button>
            <button
              onClick={handleBookAgain}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-zinc-950 font-black transition flex items-center gap-1.5 cursor-pointer shadow-md shadow-emerald-600/20"
            >
              <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" /> Book Again
            </button>
          </>
        )}

        {booking.status === 'cancelled' && (
          <button
            onClick={handleViewTicket}
            className="px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white font-bold transition flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" /> View Cancellation Receipt
          </button>
        )}

      </div>

    </div>
  );
};
