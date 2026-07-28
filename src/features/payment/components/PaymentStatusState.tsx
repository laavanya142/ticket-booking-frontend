import React from 'react';
import { CheckCircle2, XCircle, RefreshCw, ArrowLeft, Ticket, ShieldAlert } from 'lucide-react';
import { PaymentProcessResult } from '../types/payment.types';

interface PaymentStatusStateProps {
  result: PaymentProcessResult;
  onRetry: () => void;
  onCancel: () => void;
  onViewTicket: () => void;
}

export const PaymentStatusState: React.FC<PaymentStatusStateProps> = ({
  result,
  onRetry,
  onCancel,
  onViewTicket,
}) => {
  if (result.success) {
    return (
      <div className="bg-zinc-900 border border-emerald-500/40 rounded-3xl p-8 text-center space-y-6 shadow-2xl max-w-lg mx-auto animate-scaleUp">
        <div className="w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
          <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
        </div>

        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-black uppercase tracking-wider">
            Payment Confirmed
          </span>
          <h2 className="text-2xl font-black text-white">Transaction Successful!</h2>
          <p className="text-xs text-zinc-400">
            Your payment of <strong className="text-white">₹{result.amountPaid}</strong> was processed successfully.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-left space-y-2 text-xs font-mono">
          <div className="flex justify-between">
            <span className="text-zinc-500">Transaction ID:</span>
            <span className="text-white font-bold">{result.transactionId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Booking Reference:</span>
            <span className="text-emerald-400 font-bold">{result.bookingId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Timestamp:</span>
            <span className="text-zinc-400">{new Date(result.timestamp).toLocaleTimeString()}</span>
          </div>
        </div>

        <button
          onClick={onViewTicket}
          className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black text-xs uppercase tracking-wider transition shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Ticket className="w-4 h-4 stroke-[2.5]" /> View Official E-Ticket & Confirmation
        </button>
      </div>
    );
  }

  // Failure state
  return (
    <div className="bg-zinc-900 border border-red-500/40 rounded-3xl p-8 text-center space-y-6 shadow-2xl max-w-lg mx-auto animate-scaleUp">
      <div className="w-20 h-20 rounded-full bg-red-500/10 border-2 border-red-500 text-red-500 flex items-center justify-center mx-auto shadow-lg shadow-red-500/20">
        <XCircle className="w-10 h-10 stroke-[2.5]" />
      </div>

      <div className="space-y-2">
        <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/30 text-xs font-black uppercase tracking-wider">
          Transaction Failed
        </span>
        <h2 className="text-2xl font-black text-white">Payment Unsuccessful</h2>
        <p className="text-xs text-red-300 font-medium max-w-sm mx-auto">
          {result.failureReason || 'Your transaction was declined by the payment gateway. No funds were deducted.'}
        </p>
      </div>

      <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-left space-y-2 text-xs font-mono">
        <div className="flex justify-between">
          <span className="text-zinc-500">Attempt Ref:</span>
          <span className="text-zinc-300 font-bold">{result.transactionId}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500">Status:</span>
          <span className="text-red-400 font-bold">DECLINED</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onRetry}
          className="flex-1 py-3.5 px-4 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" /> Retry Payment
        </button>
        <button
          onClick={onCancel}
          className="py-3.5 px-4 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Cancel
        </button>
      </div>
    </div>
  );
};
