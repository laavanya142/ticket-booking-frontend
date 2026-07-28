import React from 'react';
import {
  Ticket,
  Film,
  IndianRupee,
  Users,
  Calendar,
  AlertCircle,
  TrendingUp,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { DashboardMetrics } from '../types/admin.types';

interface OverviewMetricsProps {
  metrics?: DashboardMetrics;
  isLoading?: boolean;
}

export const OverviewMetrics: React.FC<OverviewMetricsProps> = ({ metrics, isLoading }) => {
  if (isLoading || !metrics) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 animate-pulse">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-28 bg-zinc-900 border border-zinc-800 rounded-2xl" />
        ))}
      </div>
    );
  }

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const cards = [
    {
      id: 'total-bookings',
      title: 'Total Bookings',
      value: metrics.totalBookings.toLocaleString('en-IN'),
      badge: '+12.4% vs last week',
      badgeType: 'positive',
      icon: Ticket,
      iconBg: 'bg-red-500/10 text-red-500',
    },
    {
      id: 'active-events',
      title: 'Active Events',
      value: metrics.activeEvents,
      badge: 'Across 5 cities',
      badgeType: 'neutral',
      icon: Film,
      iconBg: 'bg-blue-500/10 text-blue-400',
    },
    {
      id: 'total-revenue',
      title: 'Total Revenue',
      value: formatCurrency(metrics.totalRevenue),
      badge: '+18.2% monthly',
      badgeType: 'positive',
      icon: IndianRupee,
      iconBg: 'bg-emerald-500/10 text-emerald-400',
    },
    {
      id: 'occupancy-rate',
      title: 'Occupancy Rate',
      value: `${metrics.occupancyRate}%`,
      badge: '+3.5% avg',
      badgeType: 'positive',
      icon: Users,
      iconBg: 'bg-amber-500/10 text-amber-400',
    },
    {
      id: 'todays-bookings',
      title: "Today's Bookings",
      value: metrics.todaysBookings,
      badge: 'Live sync',
      badgeType: 'neutral',
      icon: Calendar,
      iconBg: 'bg-purple-500/10 text-purple-400',
    },
    {
      id: 'pending-payments',
      title: 'Pending Payments',
      value: metrics.pendingPayments,
      badge: 'Placeholder Sync',
      badgeType: 'warning',
      icon: AlertCircle,
      iconBg: 'bg-amber-500/10 text-amber-500',
      isPlaceholder: true,
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className="bg-zinc-900/90 border border-zinc-800/80 rounded-2xl p-4 flex flex-col justify-between space-y-3 hover:border-zinc-700 transition shadow-lg group relative overflow-hidden"
          >
            {card.isPlaceholder && (
              <div className="absolute top-2 right-2 flex items-center gap-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase">
                <Sparkles className="w-2.5 h-2.5" /> Mock
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-400 tracking-wide">{card.title}</span>
              <div className={`p-2 rounded-xl ${card.iconBg} group-hover:scale-110 transition shrink-0`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div>
              <div className="text-xl sm:text-2xl font-black text-white tracking-tight">{card.value}</div>
              <div className="mt-1 flex items-center gap-1">
                {card.badgeType === 'positive' && (
                  <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> {card.badge}
                  </span>
                )}
                {card.badgeType === 'warning' && (
                  <span className="text-[10px] font-bold text-amber-400 flex items-center gap-0.5">
                    <AlertCircle className="w-3 h-3" /> {card.badge}
                  </span>
                )}
                {card.badgeType === 'neutral' && (
                  <span className="text-[10px] font-medium text-zinc-500 flex items-center gap-0.5">
                    <ArrowUpRight className="w-3 h-3" /> {card.badge}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
