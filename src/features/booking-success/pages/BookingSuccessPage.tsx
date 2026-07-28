import React, { useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertTriangle, RefreshCw, Ticket, Sparkles } from 'lucide-react';
import { Navbar } from '../../../components/layout/Navbar';
import { Footer } from '../../../components/layout/Footer';
import { useBookingConfirmationQuery } from '../hooks/useBookingSuccessQuery';
import { SuccessBanner } from '../components/SuccessBanner';
import { DigitalTicketCard } from '../components/DigitalTicketCard';
import { TicketActionsBar } from '../components/TicketActionsBar';
import { NotificationStatusCard } from '../components/NotificationStatusCard';

export const BookingSuccessPage: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeBookingId = bookingId || searchParams.get('bookingId') || 'BKG-77123';

  const { data: confirmation, isLoading, isError, refetch } = useBookingConfirmationQuery(activeBookingId);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 max-w-4xl w-full mx-auto px-4 py-12 space-y-6 animate-pulse">
          <div className="h-32 bg-zinc-900 rounded-3xl" />
          <div className="h-96 bg-zinc-900 rounded-3xl" />
          <div className="h-24 bg-zinc-900 rounded-3xl" />
        </div>
        <Footer />
      </div>
    );
  }

  if (isError || !confirmation) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
          <AlertTriangle className="w-12 h-12 text-red-500" />
          <h1 className="text-2xl font-black">Unable to Fetch Booking Pass</h1>
          <p className="text-sm text-zinc-400 max-w-md">
            We couldn't load the e-ticket details for reference <strong className="text-white">{activeBookingId}</strong>.
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => refetch()}
              className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 font-bold text-xs text-white shadow-lg shadow-red-600/30 transition flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" /> Retry
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 font-bold text-xs text-zinc-300 transition cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-red-500 selection:text-white">
      <Navbar />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-emerald-950 border border-emerald-500/50 px-5 py-3 rounded-2xl text-emerald-200 text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
        
        {/* Animated Banner Header */}
        <SuccessBanner bookingId={confirmation.bookingId} />

        {/* Digital E-Ticket Pass Card */}
        <DigitalTicketCard confirmation={confirmation} />

        {/* Action Buttons Bar */}
        <TicketActionsBar
          bookingId={confirmation.bookingId}
          eventTitle={confirmation.eventTitle}
          showDate={confirmation.showDate}
          showTime={confirmation.showTime}
          cinemaName={confirmation.cinemaName}
          onViewHistory={() => navigate('/booking-history')}
          onReturnHome={() => navigate('/')}
          onShowToast={showToast}
        />

        {/* Notification Statuses (Email, SMS, Push) */}
        <NotificationStatusCard
          confirmation={confirmation}
          onShowToast={showToast}
        />

      </main>

      <Footer />
    </div>
  );
};
