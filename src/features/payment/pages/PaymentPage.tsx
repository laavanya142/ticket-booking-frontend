import React, { useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, RefreshCw, AlertTriangle, ShieldCheck, Lock, CreditCard, Sparkles } from 'lucide-react';
import { Navbar } from '../../../components/layout/Navbar';
import { Footer } from '../../../components/layout/Footer';
import { SeatTimerBar } from '../../seats/components/SeatTimerBar';
import { usePaymentSessionQuery, useProcessPaymentMutation, useCancelPaymentMutation } from '../hooks/usePaymentQuery';
import { CollapsedBookingSummary } from '../components/CollapsedBookingSummary';
import { PaymentMethodSelector } from '../components/PaymentMethodSelector';
import { PaymentProcessingOverlay } from '../components/PaymentProcessingOverlay';
import { PaymentStatusState } from '../components/PaymentStatusState';
import { PaymentMethodType, PaymentProcessResult } from '../types/payment.types';

export const PaymentPage: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeBookingId = bookingId || searchParams.get('bookingId') || 'BKG-77123';
  const sessionId = searchParams.get('sessionId') || `PAY-${activeBookingId}`;

  // Queries & Mutations
  const { data: session, isLoading, isError, refetch } = usePaymentSessionQuery(sessionId);
  const processPaymentMutation = useProcessPaymentMutation();
  const cancelPaymentMutation = useCancelPaymentMutation();

  // Local Form & Selection State
  const [selectedMethodType, setSelectedMethodType] = useState<PaymentMethodType>('upi');
  const [selectedSavedMethodId, setSelectedSavedMethodId] = useState<string | null>('sm1');

  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    saveCard: true,
  });
  const [selectedBank, setSelectedBank] = useState('HDFC');
  const [selectedWallet, setSelectedWallet] = useState('paytm_wallet');

  // Transaction Outcome State
  const [paymentResult, setPaymentResult] = useState<PaymentProcessResult | null>(null);
  const [isTimerExpired, setIsTimerExpired] = useState(false);
  const [toastNotice, setToastNotice] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 3500);
  };

  const handleSelectSavedMethod = (id: string) => {
    setSelectedSavedMethodId(id);
  };

  const handleSelectMethodType = (type: PaymentMethodType) => {
    setSelectedMethodType(type);
    setSelectedSavedMethodId(null); // Clear saved selection if tab changes
  };

  const handlePayNow = async () => {
    if (isTimerExpired) {
      showToast('Payment window expired. Please re-select your seats.');
      return;
    }

    try {
      const result = await processPaymentMutation.mutateAsync({
        sessionId,
        bookingId: activeBookingId,
        method: selectedMethodType,
        savedMethodId: selectedSavedMethodId || undefined,
        upiId: selectedMethodType === 'upi' ? upiId : undefined,
        cardDetails: selectedMethodType === 'card' ? cardDetails : undefined,
        bankCode: selectedMethodType === 'netbanking' ? selectedBank : undefined,
        walletProvider: selectedMethodType === 'wallet' ? selectedWallet : undefined,
      });

      setPaymentResult(result);
    } catch {
      setPaymentResult({
        success: false,
        transactionId: `TXN-ERR-${Date.now()}`,
        bookingId: activeBookingId,
        paymentMethod: selectedMethodType,
        amountPaid: 0,
        timestamp: new Date().toISOString(),
        failureReason: 'Payment gateway communication error. Please try again.',
      });
    }
  };

  const handleCancelSession = async () => {
    await cancelPaymentMutation.mutateAsync(sessionId);
    navigate(-1);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 max-w-4xl w-full mx-auto px-4 py-12 space-y-6 animate-pulse">
          <div className="h-16 bg-zinc-900 rounded-2xl" />
          <div className="h-28 bg-zinc-900 rounded-3xl" />
          <div className="h-96 bg-zinc-900 rounded-3xl" />
        </div>
        <Footer />
      </div>
    );
  }

  if (isError || !session) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
          <AlertTriangle className="w-12 h-12 text-red-500" />
          <h1 className="text-2xl font-black">Unable to Initialize Payment Gateway</h1>
          <p className="text-sm text-zinc-400 max-w-md">
            We couldn't set up the payment session with the Payment Service. Please try again.
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => refetch()}
              className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 font-bold text-xs text-white shadow-lg shadow-red-600/30 transition flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Retry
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
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-red-500 selection:text-white pb-24">
      
      {/* Processing Spinner Overlay */}
      <PaymentProcessingOverlay isProcessing={processPaymentMutation.isPending} />

      {/* Header */}
      <Navbar />

      {/* Sub-header Navigation */}
      <div className="bg-zinc-900/80 border-b border-zinc-800 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between text-xs text-zinc-400">
          <button
            onClick={handleCancelSession}
            className="flex items-center gap-1.5 hover:text-white transition font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> Cancel Payment Session
          </button>
          <div className="flex items-center gap-2 text-[11px]">
            <span>Seats</span>
            <span>/</span>
            <span>Summary</span>
            <span>/</span>
            <span className="text-white font-semibold">Payment</span>
          </div>
        </div>
      </div>

      {/* Toast Notice */}
      {toastNotice && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-amber-950 border border-amber-500/50 px-5 py-3 rounded-2xl text-amber-200 text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toastNotice}</span>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* If payment outcome exists, render final state card */}
        {paymentResult ? (
          <PaymentStatusState
            result={paymentResult}
            onRetry={() => setPaymentResult(null)}
            onCancel={handleCancelSession}
            onViewTicket={() => {
              showToast('Redirecting to official booking ticket confirmation page...');
              setTimeout(() => {
                navigate(`/events/m1/success?bookingId=${paymentResult.bookingId}`);
              }, 400);
            }}
          />
        ) : (
          <>
            {/* Session Timer */}
            <SeatTimerBar
              initialSeconds={360} // 6 minutes
              onTimeExpired={() => {
                setIsTimerExpired(true);
                showToast('Payment window expired! Seats released.');
              }}
            />

            {/* Collapsed Booking Summary Card */}
            <CollapsedBookingSummary session={session} />

            {/* Payment Method Selector */}
            <PaymentMethodSelector
              session={session}
              selectedMethodType={selectedMethodType}
              onSelectMethodType={handleSelectMethodType}
              selectedSavedMethodId={selectedSavedMethodId}
              onSelectSavedMethod={handleSelectSavedMethod}
              upiId={upiId}
              onUpiIdChange={setUpiId}
              cardDetails={cardDetails}
              onChangeCardDetails={setCardDetails}
              selectedBank={selectedBank}
              onSelectBank={setSelectedBank}
              selectedWallet={selectedWallet}
              onSelectWallet={setSelectedWallet}
            />
          </>
        )}

      </main>

      {/* Sticky Pay Now Bar (Only if payment not completed) */}
      {!paymentResult && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 border-t border-zinc-800 backdrop-blur px-4 py-3.5 shadow-2xl">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            
            <div>
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">Payable Amount</span>
              <span className="text-2xl font-black text-emerald-400">₹{session.amountPayable}</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCancelSession}
                className="px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 font-bold text-xs transition hidden sm:block"
              >
                Cancel Session
              </button>

              <button
                type="button"
                disabled={processPaymentMutation.isPending || isTimerExpired}
                onClick={handlePayNow}
                className={`px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition shadow-lg flex items-center gap-2 ${
                  isTimerExpired
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                    : 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/30 cursor-pointer'
                }`}
              >
                <Lock className="w-4 h-4" /> Pay ₹{session.amountPayable} Securely
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
};
