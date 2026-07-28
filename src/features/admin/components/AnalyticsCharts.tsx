import React from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  TrendingUp,
  PieChart as PieChartIcon,
  BarChart3,
  Flame,
  Users,
  IndianRupee,
} from 'lucide-react';
import {
  RevenueDataPoint,
  BookingDataPoint,
  PopularEventItem,
  EventOccupancyItem,
  BookingStatusDistribution,
} from '../types/admin.types';

interface AnalyticsChartsProps {
  revenueData?: RevenueDataPoint[];
  bookingData?: BookingDataPoint[];
  popularEvents?: PopularEventItem[];
  occupancyData?: EventOccupancyItem[];
  statusDistribution?: BookingStatusDistribution[];
  isLoading?: boolean;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({
  revenueData = [],
  bookingData = [],
  popularEvents = [],
  occupancyData = [],
  statusDistribution = [],
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-pulse">
        <div className="h-80 bg-zinc-900 border border-zinc-800 rounded-3xl" />
        <div className="h-80 bg-zinc-900 border border-zinc-800 rounded-3xl" />
        <div className="h-80 bg-zinc-900 border border-zinc-800 rounded-3xl" />
        <div className="h-80 bg-zinc-900 border border-zinc-800 rounded-3xl" />
      </div>
    );
  }

  const formatCurrencyTooltip = (val: any) => [`₹${Number(val).toLocaleString('en-IN')}`, 'Revenue'];

  return (
    <div className="space-y-6">
      
      {/* Top Row: Revenue Trend & Booking Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Revenue Trend Chart */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-white">Revenue Trend</h3>
                <p className="text-xs text-zinc-400">Daily gross revenue over the past 14 days</p>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
              +18.2% Growth
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="date" stroke="#71717a" fontSize={11} tickLine={false} />
                <YAxis
                  stroke="#71717a"
                  fontSize={11}
                  tickLine={false}
                  tickFormatter={(val) => `₹${val / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181b',
                    borderColor: '#3f3f46',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '12px',
                  }}
                  formatter={formatCurrencyTooltip}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Booking Trend Chart */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-white">Booking Volume by Status</h3>
                <p className="text-xs text-zinc-400">Weekly confirmed, pending, and cancelled bookings</p>
              </div>
            </div>
            <span className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full">
              7,240 Total
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bookingData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="date" stroke="#71717a" fontSize={11} tickLine={false} />
                <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181b',
                    borderColor: '#3f3f46',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="confirmed" name="Confirmed" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" name="Pending" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="cancelled" name="Cancelled" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Bottom Row: Popular Events, Occupancy, & Status Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Popular Events Ranking */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">Popular Events</h3>
              <p className="text-xs text-zinc-400">Top grossing active shows</p>
            </div>
          </div>

          <div className="space-y-3">
            {popularEvents.map((evt, index) => (
              <div
                key={evt.id}
                className="flex items-center justify-between p-3 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-zinc-700 transition"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-xs font-black text-amber-400">
                    #{index + 1}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-white truncate max-w-[140px]">{evt.title}</h4>
                    <span className="text-[10px] text-zinc-500 font-medium">{evt.category}</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-black text-emerald-400 flex items-center justify-end gap-1">
                    <IndianRupee className="w-3 h-3" />
                    {(evt.revenue / 100000).toFixed(2)}L
                  </div>
                  <span className="text-[10px] text-zinc-400 font-mono">{evt.ticketsSold} tickets</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Occupancy by Event */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">Occupancy by Event</h3>
              <p className="text-xs text-zinc-400">Seat fill percentages</p>
            </div>
          </div>

          <div className="space-y-3">
            {occupancyData.map((item) => (
              <div key={item.id} className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-zinc-200 truncate max-w-[160px]">{item.title}</span>
                  <span className="text-amber-400 font-mono">{item.percentage}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-zinc-950 overflow-hidden border border-zinc-800 flex">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.percentage > 90
                        ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                        : item.percentage > 75
                        ? 'bg-gradient-to-r from-blue-500 to-blue-400'
                        : 'bg-gradient-to-r from-amber-500 to-amber-400'
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                  <span>Booked: {item.bookedSeats}</span>
                  <span>Total: {item.totalSeats}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Status Distribution Donut */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <PieChartIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">Status Distribution</h3>
              <p className="text-xs text-zinc-400">Order completion ratio</p>
            </div>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="count"
                >
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181b',
                    borderColor: '#3f3f46',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800 text-xs">
            {statusDistribution.map((item) => (
              <div key={item.status} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-zinc-400 text-[11px] font-bold">{item.status}:</span>
                <span className="text-white text-[11px] font-black">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
