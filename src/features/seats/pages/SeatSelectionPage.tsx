import React, { useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, RefreshCw, AlertTriangle, CheckCircle2, Ticket, Sparkles, X } from 'lucide-react';
import { Navbar } from '../../../components/layout/Navbar';
import { Footer } from '../../../components/layout/Footer';
import { useSeatLayoutQuery, useHoldSeatsMutation } from '../hooks/useSeatLayoutQuery';
import { SeatLegend } from '../components/SeatLegend';
import { SeatGrid } from '../components/SeatGrid';
import { SeatSummarySidebar } from '../components/SeatSummarySidebar';
import { SeatTimerBar } from '../components/SeatTimerBar';
import { Seat, SelectedSeatInfo } from '../types/seats.types';

export const SeatSelectionPage: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const showId = searchParams.get('showId') || eventId || 'show-default';

  // Data Query & Hold Mutation
  const { data: layout, isLoading, isError, refetch } = useSeatLayoutQuery(showId);
  const holdSeatsMutation = useHoldSeatsMutation();

  // Local State
  const [selectedSeats, setSelectedSeats] = useState<SelectedSeatInfo[]>([]);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);
  const [holdSuccessMessage, setHoldSuccessMessage] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setNoticeMessage(msg);
    setTimeout(() => setNoticeMessage(null), 3500);
  };

  const handleToggleSeat = (seat: Seat) => {
    const exists = selectedSeats.some((s) => s.seatId === seat.id);

    if (exists) {
      setSelectedSeats((prev) => prev.filter((s) => s.seatId !== seat.id));
    } else {
      if (selectedSeats.length >= 10) {
        showNotice('Maximum 10 seats can be selected per booking session.');
        return;
      }
      setSelectedSeats((prev) => [
        ...prev,
        {
          seatId: seat.id,
          row: seat.row,
          number: seat.number,
          category: seat.category,
          price: seat.price,
        },
      ]);
    }
  };

  const handleRemoveSeat = (seatId: string) => {
    setSelectedSeats((prev) => prev.filter((s) => s.seatId !== seatId));
  };

  const handleProceedToBooking = async () => {
    if (selectedSeats.length === 0) return;

    try {
      const response = await holdSeatsMutation.mutateAsync({
        showId,
        seatIds: selectedSeats.map((s) => s.seatId),
      });

      if (response.success && response.holdToken) {
        setHoldSuccessMessage(`Hold token acquired: ${response.holdToken}. Navigating to booking summary...`);
        const generatedBookingId = `BKG-${Date.now().toString().slice(-6)}`;
        setTimeout(() => {
          navigate(`/events/${eventId || 'm1'}/booking?bookingId=${generatedBookingId}&holdToken=${response.holdToken}`);
        }, 600);
      }
    } catch {
      showNotice('Failed to hold seats. Please try selecting again.');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 max-w-7xl w-full mx-auto px-4 py-12 space-y-8 animate-pulse">
          <div className="h-16 bg-zinc-900 rounded-2xl" />
          <div className="h-96 bg-zinc-900 rounded-3xl" />
        </div>
        <Footer />
      </div>
    );
  }

  if (isError || !layout) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
          <AlertTriangle className="w-12 h-12 text-red-500" />
          <h1 className="text-2xl font-black">Unable to Load Seat Layout</h1>
          <p className="text-sm text-zinc-400 max-w-md">
            We couldn't retrieve the live seat layout from the Seat Service. Please try refreshing.
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => refetch()}
              className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 font-bold text-xs text-white shadow-lg shadow-red-600/30 transition flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Retry Loading
            </button>
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 font-bold text-xs text-zinc-300 transition"
            >
              Go Back
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-red-500 selection:text-white">
      
      {/* Sticky Header */}
      <Navbar />

      {/* Navigation Sub-header */}
      <div className="bg-zinc-900/80 border-b border-zinc-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 transition text-zinc-300 hover:text-white"
              title="Back"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="font-black text-base text-white tracking-tight leading-snug">
                {layout.movieTitle}
              </h1>
              <p className="text-xs text-zinc-400">
                {layout.cinemaName} • <span className="text-red-400 font-bold">{layout.format}</span>
              </p>
            </div>
          </div>

          {/* Show info & seats counter */}
          <div className="flex items-center gap-4 text-xs text-zinc-300 bg-zinc-950/80 px-4 py-2 rounded-xl border border-zinc-800/80 self-start sm:self-auto">
            <div>
              <span className="text-[10px] text-zinc-500 uppercase block">Show Date & Time</span>
              <span className="font-bold text-white">{layout.showDate} at {layout.showTime}</span>
            </div>
            <div className="h-6 w-px bg-zinc-800" />
            <div>
              <span className="text-[10px] text-zinc-500 uppercase block">Available Seats</span>
              <span className="font-bold text-emerald-400">{layout.availableSeatsCount} / {layout.totalSeats}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notice Banner */}
      {noticeMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-amber-950 border border-amber-500/50 px-5 py-3 rounded-2xl text-amber-200 text-xs font-bold shadow-2xl flex items-center gap-3 animate-bounce">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{noticeMessage}</span>
          <button onClick={() => setNoticeMessage(null)} className="hover:text-white ml-2">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Hold Success Notification */}
      {holdSuccessMessage && (
        <div className="bg-emerald-950/90 border-b border-emerald-500/40 px-4 py-3 text-emerald-300 text-xs font-semibold flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 max-w-7xl mx-auto">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{holdSuccessMessage}</span>
          </div>
        </div>
      )}

      {/* Main Grid & Summary Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Timer & Legend Header Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <SeatTimerBar onTimeExpired={() => showNotice('Hold timer expired. Please re-select your seats.')} />
          </div>
          <div className="lg:col-span-1">
            <SeatLegend />
          </div>
        </div>

        {/* Core Layout Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left 2 Cols: Interactive Seat Map */}
          <div className="lg:col-span-2 bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-4 sm:p-6 shadow-xl space-y-6">
            <SeatGrid
              rows={layout.rows}
              selectedSeats={selectedSeats}
              onToggleSeat={handleToggleSeat}
              onSeatNotice={showNotice}
            />
          </div>

          {/* Right Col: Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <SeatSummarySidebar
              layout={layout}
              selectedSeats={selectedSeats}
              onRemoveSeat={handleRemoveSeat}
              onProceedToBooking={handleProceedToBooking}
              isHolding={holdSeatsMutation.isPending}
            />
          </div>

        </div>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
