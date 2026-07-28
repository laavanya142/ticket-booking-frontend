import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Film,
  MapPin,
  Calendar,
  IndianRupee,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { AdminEvent } from '../types/admin.types';
import { useAddEventMutation, useEditEventMutation, useDeleteEventMutation } from '../hooks/useAdminQuery';

interface EventManagementTableProps {
  events?: AdminEvent[];
  total?: number;
  isLoading?: boolean;
}

export const EventManagementTable: React.FC<EventManagementTableProps> = ({
  events = [],
  isLoading,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Selected event for detail modal
  const [selectedEvent, setSelectedEvent] = useState<AdminEvent | null>(null);

  // Toast / Banner state
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  // Mutations
  const addEventMut = useAddEventMutation();
  const editEventMut = useEditEventMutation();
  const deleteEventMut = useDeleteEventMutation();

  const triggerToast = (msg: string) => {
    setActionMessage(msg);
    setTimeout(() => setActionMessage(null), 4000);
  };

  // Filter logic
  const filteredEvents = events.filter((evt) => {
    const matchesSearch =
      evt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === 'ALL' || evt.category.toLowerCase() === categoryFilter.toLowerCase();

    const matchesStatus = statusFilter === 'ALL' || evt.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage) || 1;
  const paginatedEvents = filteredEvents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleAddEventClick = () => {
    addEventMut.mutate(
      { title: 'New Premier Event' },
      {
        onSuccess: (res) => {
          triggerToast(res.message);
        },
      }
    );
  };

  const handleEditClick = (evt: AdminEvent, e: React.MouseEvent) => {
    e.stopPropagation();
    editEventMut.mutate(
      { id: evt.id, data: { title: evt.title } },
      {
        onSuccess: (res) => {
          triggerToast(res.message);
        },
      }
    );
  };

  const handleDeleteClick = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteEventMut.mutate(id, {
      onSuccess: (res) => {
        triggerToast(res.message);
      },
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Toast Notification for Placeholder Actions */}
      {actionMessage && (
        <div className="bg-amber-950/80 border border-amber-500/50 p-4 rounded-2xl flex items-center justify-between text-amber-200 text-xs font-bold shadow-xl animate-fadeIn">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{actionMessage}</span>
          </div>
          <button onClick={() => setActionMessage(null)} className="text-amber-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-900 border border-zinc-800 p-5 rounded-3xl">
        <div className="space-y-1">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <Film className="w-5 h-5 text-red-500" /> Event Catalog Management
          </h2>
          <p className="text-xs text-zinc-400">View, search, filter, and manage live shows and screenings</p>
        </div>

        <button
          onClick={handleAddEventClick}
          disabled={addEventMut.isPending}
          className="px-5 py-2.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg shadow-red-600/30 flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Event (Placeholder)</span>
        </button>
      </div>

      {/* Search & Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search by title, category, location..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500 transition"
          />
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        {/* Category Filter */}
        <div className="relative">
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer transition"
          >
            <option value="ALL">All Categories</option>
            <option value="Movies">Movies</option>
            <option value="Concerts">Concerts</option>
            <option value="Standup Comedy">Standup Comedy</option>
            <option value="Music Festival">Music Festival</option>
          </select>
          <Filter className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer transition"
          >
            <option value="ALL">All Statuses</option>
            <option value="ONGOING">ONGOING</option>
            <option value="UPCOMING">UPCOMING</option>
            <option value="COMPLETED">COMPLETED</option>
          </select>
          <Filter className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Events Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 border-b border-zinc-800 text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Event</th>
                <th className="p-4">Category</th>
                <th className="p-4">Location</th>
                <th className="p-4">Status</th>
                <th className="p-4">Shows</th>
                <th className="p-4">Revenue</th>
                <th className="p-4">Avg Fill</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-zinc-500 font-medium">
                    Loading event data...
                  </td>
                </tr>
              ) : paginatedEvents.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-zinc-500 font-medium">
                    No matching events found in catalog.
                  </td>
                </tr>
              ) : (
                paginatedEvents.map((evt) => (
                  <tr
                    key={evt.id}
                    onClick={() => setSelectedEvent(evt)}
                    className="hover:bg-zinc-800/40 transition cursor-pointer group"
                  >
                    {/* Event Poster & Title */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={evt.posterUrl}
                          alt={evt.title}
                          className="w-10 h-12 rounded-xl object-cover border border-zinc-700 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-white group-hover:text-red-400 transition">
                            {evt.title}
                          </div>
                          <span className="text-[10px] text-zinc-500">{evt.rating} • {evt.priceRange}</span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-xl bg-zinc-800 text-zinc-300 font-medium text-[11px]">
                        {evt.category}
                      </span>
                    </td>

                    {/* Location */}
                    <td className="p-4">
                      <div className="flex items-center gap-1 text-zinc-400">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{evt.location}</span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          evt.status === 'ONGOING'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                            : evt.status === 'UPCOMING'
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                            : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {evt.status}
                      </span>
                    </td>

                    {/* Total Shows */}
                    <td className="p-4 font-bold text-white">{evt.totalShows}</td>

                    {/* Total Revenue */}
                    <td className="p-4 font-mono font-bold text-emerald-400">
                      ₹{(evt.totalRevenue / 100000).toFixed(2)}L
                    </td>

                    {/* Avg Occupancy */}
                    <td className="p-4 font-mono font-bold text-amber-400">{evt.avgOccupancy}%</td>

                    {/* Actions */}
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setSelectedEvent(evt)}
                          title="View Details"
                          className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => handleEditClick(evt, e)}
                          title="Edit Event (Placeholder)"
                          className="p-2 rounded-xl bg-zinc-800 hover:bg-amber-600/20 text-zinc-300 hover:text-amber-400 transition cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => handleDeleteClick(evt.id, e)}
                          title="Delete Event (Placeholder)"
                          className="p-2 rounded-xl bg-zinc-800 hover:bg-red-600/20 text-zinc-300 hover:text-red-400 transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
          <span>
            Showing Page <strong className="text-white">{currentPage}</strong> of{' '}
            <strong className="text-white">{totalPages}</strong> ({filteredEvents.length} events)
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-xl bg-zinc-950 border border-zinc-800 disabled:opacity-40 hover:bg-zinc-800 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-xl bg-zinc-950 border border-zinc-800 disabled:opacity-40 hover:bg-zinc-800 transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-xl w-full p-6 space-y-6 shadow-2xl relative animate-fadeIn">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex gap-4 items-start">
              <img
                src={selectedEvent.posterUrl}
                alt={selectedEvent.title}
                className="w-24 h-32 rounded-2xl object-cover border border-zinc-700 shadow-lg"
              />
              <div className="space-y-1.5 flex-1">
                <span className="px-2.5 py-0.5 rounded-full bg-red-600/10 text-red-400 text-[10px] font-bold uppercase tracking-wider">
                  {selectedEvent.category}
                </span>
                <h3 className="text-xl font-black text-white">{selectedEvent.title}</h3>
                <p className="text-xs text-zinc-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" /> {selectedEvent.venue}
                </p>
                <p className="text-xs text-zinc-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-zinc-500" /> {selectedEvent.startDate} to {selectedEvent.endDate}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4 bg-zinc-950 rounded-2xl border border-zinc-800 text-center">
              <div>
                <span className="text-[10px] text-zinc-500 font-bold uppercase">Total Revenue</span>
                <div className="text-base font-black text-emerald-400">₹{(selectedEvent.totalRevenue / 100000).toFixed(2)}L</div>
              </div>
              <div>
                <span className="text-[10px] text-zinc-500 font-bold uppercase">Scheduled Shows</span>
                <div className="text-base font-black text-white">{selectedEvent.totalShows}</div>
              </div>
              <div>
                <span className="text-[10px] text-zinc-500 font-bold uppercase">Avg Fill</span>
                <div className="text-base font-black text-amber-400">{selectedEvent.avgOccupancy}%</div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-zinc-800">
              <button
                onClick={() => setSelectedEvent(null)}
                className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
