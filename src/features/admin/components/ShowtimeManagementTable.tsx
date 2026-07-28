import React, { useState } from 'react';
import {
  Clock,
  Search,
  Filter,
  Users,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
} from 'lucide-react';
import { AdminShowtime } from '../types/admin.types';

interface ShowtimeManagementTableProps {
  showtimes?: AdminShowtime[];
  isLoading?: boolean;
}

export const ShowtimeManagementTable: React.FC<ShowtimeManagementTableProps> = ({
  showtimes = [],
  isLoading,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredShowtimes = showtimes.filter((show) => {
    const matchesSearch =
      show.eventTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      show.screen.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || show.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-900 border border-zinc-800 p-5 rounded-3xl">
        <div className="space-y-1">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-500" /> Showtime & Occupancy Monitor
          </h2>
          <p className="text-xs text-zinc-400">Track real-time auditorium capacity, seat sales, and show statuses</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-2xl">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>Real-time Screen Occupancy</span>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="relative">
          <input
            type="text"
            placeholder="Search show by title or screen auditorium..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500 transition"
          />
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer transition"
          >
            <option value="ALL">All Statuses</option>
            <option value="AVAILABLE">AVAILABLE</option>
            <option value="ALMOST_FULL">ALMOST_FULL</option>
            <option value="SOLD_OUT">SOLD_OUT</option>
          </select>
          <Filter className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Showtimes Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 border-b border-zinc-800 text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Event Title</th>
                <th className="p-4">Auditorium Screen</th>
                <th className="p-4">Date & Time</th>
                <th className="p-4">Ticket Price</th>
                <th className="p-4">Seat Capacity</th>
                <th className="p-4">Occupancy %</th>
                <th className="p-4 text-right">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-zinc-500">
                    Loading showtime records...
                  </td>
                </tr>
              ) : filteredShowtimes.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-zinc-500">
                    No matching showtimes found.
                  </td>
                </tr>
              ) : (
                filteredShowtimes.map((show) => (
                  <tr key={show.id} className="hover:bg-zinc-800/40 transition">
                    <td className="p-4 font-bold text-white">{show.eventTitle}</td>

                    <td className="p-4 text-zinc-400 font-medium">{show.screen}</td>

                    <td className="p-4">
                      <div className="font-mono text-zinc-300">{show.date}</div>
                      <span className="text-[11px] text-amber-400 font-bold">{show.time}</span>
                    </td>

                    <td className="p-4 font-mono font-bold text-emerald-400">₹{show.ticketPrice}</td>

                    <td className="p-4 font-mono">
                      <span className="text-white font-bold">{show.bookedSeats}</span> / {show.totalSeats} seats
                    </td>

                    {/* Occupancy Progress Bar */}
                    <td className="p-4 w-48">
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-bold">
                          <span className="text-zinc-400">Fill</span>
                          <span className="text-white font-mono">{show.occupancyPercentage}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-zinc-950 overflow-hidden border border-zinc-800">
                          <div
                            className={`h-full rounded-full ${
                              show.occupancyPercentage >= 100
                                ? 'bg-red-500'
                                : show.occupancyPercentage >= 90
                                ? 'bg-amber-500'
                                : 'bg-emerald-500'
                            }`}
                            style={{ width: `${show.occupancyPercentage}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="p-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          show.status === 'SOLD_OUT'
                            ? 'bg-red-500/10 text-red-500 border border-red-500/30'
                            : show.status === 'ALMOST_FULL'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                            : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        }`}
                      >
                        {show.status === 'SOLD_OUT' && <XCircle className="w-3 h-3" />}
                        {show.status === 'ALMOST_FULL' && <AlertTriangle className="w-3 h-3" />}
                        {show.status === 'AVAILABLE' && <CheckCircle2 className="w-3 h-3" />}
                        {show.status.replace('_', ' ')}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
