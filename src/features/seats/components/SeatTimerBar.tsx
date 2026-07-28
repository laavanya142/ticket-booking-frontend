import React, { useState, useEffect } from 'react';
import { Clock, ShieldAlert } from 'lucide-react';

interface SeatTimerBarProps {
  initialSeconds?: number;
  onTimeExpired?: () => void;
}

export const SeatTimerBar: React.FC<SeatTimerBarProps> = ({
  initialSeconds = 600, // 10 minutes
  onTimeExpired,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) {
      onTimeExpired?.();
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft, onTimeExpired]);

  const minutes = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const isLowTime = secondsLeft < 120; // less than 2 mins

  return (
    <div className={`px-4 py-2.5 rounded-2xl border flex items-center justify-between text-xs font-bold transition shadow-lg ${
      isLowTime
        ? 'bg-red-950/90 border-red-500/50 text-red-300 animate-pulse'
        : 'bg-zinc-900/90 border-zinc-800 text-zinc-300'
    }`}>
      <div className="flex items-center gap-2">
        <Clock className={`w-4 h-4 ${isLowTime ? 'text-red-400' : 'text-amber-400'}`} />
        <span>Session Seat Hold Timer:</span>
      </div>

      <div className="flex items-center gap-2">
        <span className={`text-sm font-black font-mono px-2 py-0.5 rounded ${
          isLowTime ? 'bg-red-600 text-white' : 'bg-zinc-950 text-amber-400 border border-zinc-800'
        }`}>
          {formattedTime}
        </span>
        {isLowTime && <span className="text-[10px] uppercase tracking-wider text-red-400 font-extrabold hidden sm:inline">Closing soon</span>}
      </div>
    </div>
  );
};
