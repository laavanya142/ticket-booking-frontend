import React, { useState } from 'react';
import { Download, Share2, CalendarPlus, History, Home, Check } from 'lucide-react';
import { useDownloadTicketMutation, useShareBookingMutation } from '../hooks/useBookingSuccessQuery';

interface TicketActionsBarProps {
  bookingId: string;
  eventTitle: string;
  showDate: string;
  showTime: string;
  cinemaName: string;
  onViewHistory: () => void;
  onReturnHome: () => void;
  onShowToast: (msg: string) => void;
}

export const TicketActionsBar: React.FC<TicketActionsBarProps> = ({
  bookingId,
  eventTitle,
  showDate,
  showTime,
  cinemaName,
  onViewHistory,
  onReturnHome,
  onShowToast,
}) => {
  const downloadMutation = useDownloadTicketMutation();
  const shareMutation = useShareBookingMutation();
  const [copiedLink, setCopiedLink] = useState(false);

  const handleDownload = async () => {
    try {
      const res = await downloadMutation.mutateAsync(bookingId);
      onShowToast(`Downloading ticket PDF: ${res.filename}`);
      
      // Create temporary mock download trigger
      const link = document.createElement('a');
      link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(`BOOKING PASS\nID: ${bookingId}\nEvent: ${eventTitle}\nCinema: ${cinemaName}\nShow: ${showDate} @ ${showTime}`);
      link.download = res.filename;
      link.click();
    } catch {
      onShowToast('Failed to download ticket. Please try again.');
    }
  };

  const handleShare = async () => {
    try {
      const shareData = await shareMutation.mutateAsync(bookingId);
      if (navigator.share) {
        await navigator.share({
          title: shareData.title,
          text: `Check out my ticket for ${eventTitle} at ${cinemaName}!`,
          url: shareData.shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareData.shareUrl);
        setCopiedLink(true);
        onShowToast('Ticket share link copied to clipboard!');
        setTimeout(() => setCopiedLink(false), 2500);
      }
    } catch {
      onShowToast('Ticket link copied to clipboard.');
    }
  };

  const handleAddToCalendar = () => {
    const calendarText = `Movie: ${eventTitle}\nCinema: ${cinemaName}\nShowtime: ${showDate} at ${showTime}`;
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      `Movie: ${eventTitle}`
    )}&details=${encodeURIComponent(calendarText)}&location=${encodeURIComponent(cinemaName)}`;
    
    window.open(googleCalendarUrl, '_blank');
    onShowToast('Opening Calendar to add showtime reminder...');
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 space-y-4 shadow-xl">
      <h3 className="font-bold text-xs uppercase tracking-wider text-zinc-400">Quick Actions</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        
        {/* Download Ticket */}
        <button
          onClick={handleDownload}
          disabled={downloadMutation.isPending}
          className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/80 text-white transition flex flex-col items-center justify-center text-center gap-2 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-red-600/10 border border-red-500/20 text-red-500 flex items-center justify-center group-hover:scale-110 transition">
            <Download className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold">Download PDF</span>
        </button>

        {/* Share Ticket */}
        <button
          onClick={handleShare}
          disabled={shareMutation.isPending}
          className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/80 text-white transition flex flex-col items-center justify-center text-center gap-2 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition">
            {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
          </div>
          <span className="text-xs font-bold">{copiedLink ? 'Link Copied!' : 'Share Pass'}</span>
        </button>

        {/* Add to Calendar */}
        <button
          onClick={handleAddToCalendar}
          className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/80 text-white transition flex flex-col items-center justify-center text-center gap-2 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition">
            <CalendarPlus className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold">Add to Calendar</span>
        </button>

        {/* View Booking History */}
        <button
          onClick={onViewHistory}
          className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/80 text-white transition flex flex-col items-center justify-center text-center gap-2 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition">
            <History className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold">Booking History</span>
        </button>

        {/* Return Home */}
        <button
          onClick={onReturnHome}
          className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/80 text-white transition flex flex-col items-center justify-center text-center gap-2 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center group-hover:scale-110 transition">
            <Home className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold">Return Home</span>
        </button>

      </div>
    </div>
  );
};
