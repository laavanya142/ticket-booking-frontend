import React, { useState } from 'react';
import {
  Ticket,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  CreditCard,
  User,
  Calendar,
} from 'lucide-react';
import { AdminBooking } from '../types/admin.types';

interface BookingManagementTableProps {
  bookings?: AdminBooking[];
  isLoading?: boolean;
}

export const BookingManagementTable: React.FC<BookingManagementTableProps> = ({
  bookings = [],
  isLoading,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.bookingCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.eventTitle.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-900 border border-zinc-800 p-5 rounded-3xl">
        <div className="space-y-1">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <Ticket className="w-5 h-5 text-emerald-500" /> Booking Orders & Transactions
          </h2>
          <p className="text-xs text-zinc-400">Search customer tickets, payment status, and order audit logs</p>
        </div>

        <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-2xl">
          {filteredBookings.length} Orders Loaded
        </span>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="relative">
          <input
            type="text"
            placeholder="Search booking ID, customer name, email..."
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
            <option value="CONFIRMED">CONFIRMED</option>
            <option value="PENDING">PENDING</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>
          <Filter className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 border-b border-zinc-800 text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Booking ID</th>
                <th className="p-4">Customer Details</th>
                <th className="p-4">Event & Show</th>
                <th className="p-4">Seats Allocated</th>
                <th className="p-4">Total Paid</th>
                <th className="p-4">Payment Method</th>
                <th className="p-4 text-right">Order Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-zinc-500">
                    Loading customer bookings...
                  </td>
                </tr>
              ) : filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-zinc-500">
                    No matching bookings found.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((bk) => (
                  <tr key={bk.id} className="hover:bg-zinc-800/40 transition">
                    <td className="p-4 font-mono font-black text-red-400">{bk.bookingCode}</td>

                    <td className="p-4">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-zinc-500" />
                        {bk.customerName}
                      </div>
                      <div className="text-[10px] text-zinc-400">{bk.customerEmail}</div>
                    </td>

                    <td className="p-4">
                      <div className="font-bold text-zinc-200">{bk.eventTitle}</div>
                      <div className="text-[10px] text-zinc-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-zinc-500" />
                        {bk.showDate} • {bk.showTime}
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {bk.seats.map((seat) => (
                          <span
                            key={seat}
                            className="px-2 py-0.5 rounded-lg bg-zinc-950 border border-zinc-800 text-[10px] font-mono font-bold text-amber-400"
                          >
                            {seat}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="p-4 font-mono font-bold text-emerald-400">
                      ₹{bk.totalAmount.toLocaleString('en-IN')}
                    </td>

                    <td className="p-4 text-zinc-400">
                      <div className="flex items-center gap-1.5 text-[11px]">
                        <CreditCard className="w-3.5 h-3.5 text-zinc-500" />
                        {bk.paymentMethod}
                      </div>
                    </td>

                    <td className="p-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          bk.status === 'CONFIRMED'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                            : bk.status === 'PENDING'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                            : 'bg-red-500/10 text-red-400 border border-red-500/30'
                        }`}
                      >
                        {bk.status === 'CONFIRMED' && <CheckCircle2 className="w-3 h-3" />}
                        {bk.status === 'PENDING' && <Clock className="w-3 h-3" />}
                        {bk.status === 'CANCELLED' && <XCircle className="w-3 h-3" />}
                        {bk.status}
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
