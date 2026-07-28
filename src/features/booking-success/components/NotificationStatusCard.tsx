import React, { useState } from 'react';
import { Mail, MessageSquare, BellRing, CheckCircle2, RefreshCw, Send } from 'lucide-react';
import { BookingConfirmationData } from '../types/bookingSuccess.types';
import { useResendConfirmationMutation } from '../hooks/useBookingSuccessQuery';

interface NotificationStatusCardProps {
  confirmation: BookingConfirmationData;
  onShowToast: (msg: string) => void;
}

export const NotificationStatusCard: React.FC<NotificationStatusCardProps> = ({
  confirmation,
  onShowToast,
}) => {
  const resendMutation = useResendConfirmationMutation();
  const [resentStatus, setResentStatus] = useState<string | null>(null);

  const handleResend = async () => {
    try {
      const res = await resendMutation.mutateAsync({
        bookingId: confirmation.bookingId,
        email: confirmation.userEmail,
        phone: confirmation.userPhone,
      });
      setResentStatus(res.message);
      onShowToast(res.message);
    } catch {
      onShowToast('Failed to resend notifications. Please try again.');
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 sm:p-6 space-y-4 text-white shadow-xl">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-xs uppercase tracking-wider text-zinc-400">
          Instant Notification Dispatches
        </h3>

        <button
          onClick={handleResend}
          disabled={resendMutation.isPending}
          className="px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-xs text-zinc-300 font-bold transition flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${resendMutation.isPending ? 'animate-spin' : ''}`} />
          <span>Resend Confirmations</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        
        {/* Email Dispatch */}
        <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <span className="font-bold text-xs text-white">Email Sent</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            </div>
            <p className="text-[11px] text-zinc-500 truncate">{confirmation.userEmail}</p>
          </div>
        </div>

        {/* SMS Dispatch */}
        <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <span className="font-bold text-xs text-white">SMS Sent</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            </div>
            <p className="text-[11px] text-zinc-500 truncate">{confirmation.userPhone}</p>
          </div>
        </div>

        {/* Push Notification */}
        <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <BellRing className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <span className="font-bold text-xs text-white">Push Alert</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            </div>
            <p className="text-[11px] text-zinc-500">App Wallet Sync Active</p>
          </div>
        </div>

      </div>

      {resentStatus && (
        <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <Send className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{resentStatus}</span>
        </div>
      )}
    </div>
  );
};
