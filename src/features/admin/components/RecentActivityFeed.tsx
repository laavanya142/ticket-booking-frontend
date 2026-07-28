import React from 'react';
import { Activity, Ticket, Clock, CreditCard, Film, Sparkles } from 'lucide-react';
import { ActivityItem } from '../types/admin.types';

interface RecentActivityFeedProps {
  activity?: ActivityItem[];
  isLoading?: boolean;
}

export const RecentActivityFeed: React.FC<RecentActivityFeedProps> = ({
  activity = [],
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-4 animate-pulse h-64" />
    );
  }

  const getIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'booking':
        return <Ticket className="w-4 h-4 text-emerald-400" />;
      case 'payment':
        return <CreditCard className="w-4 h-4 text-amber-400" />;
      case 'showtime':
        return <Clock className="w-4 h-4 text-red-400" />;
      case 'event':
      default:
        return <Film className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 space-y-4 shadow-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-white">Recent System Activity</h3>
            <p className="text-xs text-zinc-400">Live feed of bookings, payments, and show status updates</p>
          </div>
        </div>

        <span className="text-xs font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> Live Feed
        </span>
      </div>

      <div className="space-y-3 pt-2">
        {activity.map((act) => (
          <div
            key={act.id}
            className="flex items-start justify-between p-3.5 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-zinc-700 transition"
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 shrink-0 mt-0.5">
                {getIcon(act.type)}
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">{act.title}</h4>
                <p className="text-[11px] text-zinc-400 mt-0.5">{act.description}</p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="text-[10px] font-mono text-zinc-500 block">{act.timestamp}</span>
              {act.amount && (
                <span className="text-xs font-black text-emerald-400 block mt-0.5">
                  +₹{act.amount.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
