import React, { useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, RefreshCw, AlertTriangle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Navbar } from '../../../components/layout/Navbar';
import { Footer } from '../../../components/layout/Footer';
import { SeatTimerBar } from '../../seats/components/SeatTimerBar';
import { useBookingSummaryQuery, useValidatePromoMutation } from '../hooks/useBookingQuery';
import { BookingSummaryCard } from '../components/BookingSummaryCard';
import { PromoCodeSection } from '../components/PromoCodeSection';
import { PriceBreakdown } from '../components/PriceBreakdown';
import { TermsAndConditions } from '../components/TermsAndConditions';
import { StickyPaymentBar } from '../components/StickyPaymentBar';

export const BookingSummaryPage: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeBookingId = bookingId || searchParams.get('bookingId') || 'BKG-77123';

  // TanStack Query
  const { data: summary, isLoading, isError, refetch } = useBookingSummaryQuery(activeBookingId);
  const validatePromoMutation = useValidatePromoMutation();

  // Local State
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(true);
  const [isTimerExpired, setIsTimerExpired] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleApplyPromo = async (code: string): Promise<boolean> => {
    if (!summary) return false;
    try {
      const result = await validatePromoMutation.mutateAsync({
        code,
        cartTotal: summary.grandTotal,
      });

      if (result.valid) {
        setAppliedPromo({ code: result.code, discount: result.discountAmount });
        showToast(result.message);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    showToast('Promo code removed.');
  };

  const handleProceedToPayment = () => {
    if (!termsAccepted) {
      showToast('Please accept the Terms & Conditions to proceed.');
      return;
    }
    if (isTimerExpired) {
      showToast('Hold session expired. Please re-select your seats.');
      return;
    }

    // Redirect to Feature 6: Payment Page
    showToast('Redirecting to secure Payment Gateway...');
    setTimeout(() => {
      navigate(`/events/${summary?.eventId || 'm1'}/payment?bookingId=${activeBookingId}`);
    }, 400);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 max-w-7xl w-full mx-auto px-4 py-12 space-y-8 animate-pulse">
          <div className="h-16 bg-zinc-900 rounded-2xl" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-64 bg-zinc-900 rounded-3xl" />
              <div className="h-40 bg-zinc-900 rounded-3xl" />
            </div>
            <div className="h-80 bg-zinc-900 rounded-3xl" />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (isError || !summary) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
          <AlertTriangle className="w-12 h-12 text-red-500" />
          <h1 className="text-2xl font-black">Unable to Retrieve Booking Summary</h1>
          <p className="text-sm text-zinc-400 max-w-md">
            We couldn't fetch your active booking details from the Booking Service. Please check your connection.
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => refetch()}
              className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 font-bold text-xs text-white shadow-lg shadow-red-600/30 transition flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Retry
            </button>
            <button
              onClick={() => navigate('/events')}
              className="px-6 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 font-bold text-xs text-zinc-300 transition"
            >
              Back to Events
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const finalGrandTotal = Math.max(0, summary.grandTotal - (appliedPromo?.discount || 0));

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-red-500 selection:text-white pb-24">
      
      {/* Header */}
      <Navbar />

      {/* Sub-header Navigation */}
      <div className="bg-zinc-900/80 border-b border-zinc-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-zinc-400">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 hover:text-white transition font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Seat Selection
          </button>
          <div className="flex items-center gap-2 text-[11px]">
            <span>Seats</span>
            <span>/</span>
            <span className="text-white font-semibold">Booking Review</span>
          </div>
        </div>
      </div>

      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-zinc-900 border border-zinc-700 px-5 py-3 rounded-2xl text-white text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Countdown Hold Timer */}
        <SeatTimerBar
          initialSeconds={480} // 8 mins
          onTimeExpired={() => {
            setIsTimerExpired(true);
            showToast('Hold session expired! Seats have been released.');
          }}
        />

        {/* Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left 2 Cols: Order Details + Promos + T&C */}
          <div className="lg:col-span-2 space-y-6">
            <BookingSummaryCard summary={summary} />

            <PromoCodeSection
              onApplyPromo={handleApplyPromo}
              onRemovePromo={handleRemovePromo}
              appliedCode={appliedPromo?.code}
              discountAmount={appliedPromo?.discount}
              isLoading={validatePromoMutation.isPending}
            />

            <TermsAndConditions
              accepted={termsAccepted}
              onToggleAccept={() => setTermsAccepted(!termsAccepted)}
            />
          </div>

          {/* Right Col: Price Breakdown & Sticky Action */}
          <div className="lg:col-span-1 space-y-6 sticky top-24">
            <PriceBreakdown
              summary={summary}
              discountAmount={appliedPromo?.discount || 0}
            />
          </div>

        </div>

      </main>

      {/* Sticky Bottom Payment Bar */}
      <StickyPaymentBar
        grandTotal={finalGrandTotal}
        discountAmount={appliedPromo?.discount || 0}
        isTimerExpired={isTimerExpired}
        termsAccepted={termsAccepted}
        onProceedToPayment={handleProceedToPayment}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
};
