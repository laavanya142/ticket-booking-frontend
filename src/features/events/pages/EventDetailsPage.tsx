import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Film, Ticket, AlertTriangle, Sparkles, CheckCircle2 } from 'lucide-react';
import { Navbar } from '../../../components/layout/Navbar';
import { Footer } from '../../../components/layout/Footer';
import { TrailerModal } from '../../../components/common/TrailerModal';
import { CitySelectorModal } from '../../../components/common/CitySelectorModal';
import { useEventDetailsQuery, useRecommendedEventsQuery } from '../hooks/useEventDetailsQuery';
import { EventDetailsHero } from '../components/EventDetailsHero';
import { ShowtimeSelector } from '../components/ShowtimeSelector';
import { CastSection } from '../components/CastSection';
import { VenueFacilitiesSection } from '../components/VenueFacilitiesSection';
import { SimilarEventsSection } from '../components/SimilarEventsSection';
import { StickyBookingBar } from '../components/StickyBookingBar';
import { CinemaShowtimeVenue, ShowtimeSlot } from '../types/eventDetails.types';

export const EventDetailsPage: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();

  // Queries
  const { data: event, isLoading, isError, refetch } = useEventDetailsQuery(eventId);
  const { data: recommendations } = useRecommendedEventsQuery(eventId);

  // Modals / State
  const [activeTrailerUrl, setActiveTrailerUrl] = useState<string | null>(null);
  const [selectedSlotNotice, setSelectedSlotNotice] = useState<{ venue: CinemaShowtimeVenue; slot: ShowtimeSlot } | null>(null);

  const scrollToShowtimes = () => {
    const el = document.getElementById('showtimes-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectSlot = (venue: CinemaShowtimeVenue, slot: ShowtimeSlot) => {
    setSelectedSlotNotice({ venue, slot });
    navigate(`/events/${eventId}/seats?showId=${slot.id}&venueId=${venue.id}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 max-w-7xl w-full mx-auto px-4 py-12 space-y-8 animate-pulse">
          <div className="h-80 bg-zinc-900 rounded-3xl" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 h-60 bg-zinc-900 rounded-2xl" />
            <div className="h-60 bg-zinc-900 rounded-2xl" />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (isError || !event) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
          <AlertTriangle className="w-12 h-12 text-red-500" />
          <h1 className="text-2xl font-black">Unable to Load Event Details</h1>
          <p className="text-sm text-zinc-400 max-w-md">
            We couldn't retrieve event data from the Event Service microservice. Please check your network connection or try again.
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => refetch()}
              className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 font-bold text-xs text-white shadow-lg shadow-red-600/30 transition"
            >
              Retry Connection
            </button>
            <button
              onClick={() => navigate('/events')}
              className="px-6 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 font-bold text-xs text-zinc-300 transition"
            >
              Back to Events
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-red-500 selection:text-white pb-16">
      
      {/* Header */}
      <Navbar />

      {/* Back Navigation Bar */}
      <div className="bg-zinc-900/60 border-b border-zinc-800/80 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-zinc-400">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 hover:text-white transition font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Listings
          </button>
          <div className="flex items-center gap-2 text-[11px]">
            <span>Events</span>
            <span>/</span>
            <span className="capitalize">{event.category}</span>
            <span>/</span>
            <span className="text-white font-semibold truncate max-w-[150px] sm:max-w-none">{event.title}</span>
          </div>
        </div>
      </div>

      {/* Hero Banner Section */}
      <EventDetailsHero
        event={event}
        onPlayTrailer={(url) => setActiveTrailerUrl(url)}
        onBookClick={scrollToShowtimes}
      />

      {/* Slot Selection Confirmation Banner / Modal simulation */}
      {selectedSlotNotice && (
        <div className="bg-emerald-950/80 border-y border-emerald-500/30 px-4 py-3 text-emerald-300 text-xs font-semibold flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>
              Selected <strong className="text-white">{selectedSlotNotice.slot.time}</strong> show at{' '}
              <strong className="text-white">{selectedSlotNotice.venue.cinemaName}</strong> ({selectedSlotNotice.slot.format}).
            </span>
          </div>
          <button
            onClick={() => setSelectedSlotNotice(null)}
            className="px-3 py-1 bg-emerald-800 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold shrink-0"
          >
            Change Show
          </button>
        </div>
      )}

      {/* Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* Synopsis & About */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <Film className="w-5 h-5 text-red-500" /> About the Experience
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed max-w-4xl font-normal">
            {event.synopsis}
          </p>
        </section>

        {/* Cast & Crew Section */}
        {event.cast && event.cast.length > 0 && (
          <CastSection cast={event.cast} directorOrOrganizer={event.directorOrOrganizer} />
        )}

        {/* Showtimes & Cinema Venues */}
        <ShowtimeSelector
          venues={event.venues}
          onSelectSlot={handleSelectSlot}
        />

        {/* Venue Facilities */}
        <VenueFacilitiesSection
          venueName={event.venues[0]?.cinemaName}
          address={event.venues[0]?.address}
          cityName={event.cityName}
          facilities={event.venues[0]?.facilities}
        />

        {/* Similar Recommended Events */}
        {recommendations && recommendations.length > 0 && (
          <SimilarEventsSection events={recommendations} />
        )}

      </main>

      {/* Sticky Bottom Booking Bar */}
      <StickyBookingBar event={event} onBookClick={scrollToShowtimes} />

      {/* Trailer Video Modal */}
      {activeTrailerUrl && (
        <TrailerModal
          trailerUrl={activeTrailerUrl}
          title={event.title}
          onClose={() => setActiveTrailerUrl(null)}
        />
      )}

      {/* City Selector Modal */}
      <CitySelectorModal />

      {/* Footer */}
      <Footer />
    </div>
  );
};
