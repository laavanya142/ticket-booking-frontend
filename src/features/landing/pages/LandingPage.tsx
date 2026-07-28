import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Navbar } from '../../../components/layout/Navbar';
import { CategoryBar } from '../../../components/layout/CategoryBar';
import { HeroCarousel } from '../components/HeroCarousel';
import { RecommendedMovies } from '../components/RecommendedMovies';
import { LiveEventsSection } from '../components/LiveEventsSection';
import { StreamBanner } from '../components/StreamBanner';
import { OffersBanner } from '../components/OffersBanner';
import { CinemaChains } from '../components/CinemaChains';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { StatsSection } from '../components/StatsSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { CallToActionSection } from '../components/CallToActionSection';
import { Footer } from '../../../components/layout/Footer';
import { TrailerModal } from '../../../components/common/TrailerModal';
import { CitySelectorModal } from '../../../components/common/CitySelectorModal';
import { AuthModal } from '../../../components/common/AuthModal';
import { useLocation } from '../../../context/LocationContext';
import { eventService } from '../../../services/apiClient';
import { Movie, LiveEvent, HeroBanner } from '../types/landing.types';

export const LandingPage: React.FC = () => {
  const { selectedCity } = useLocation();

  const [activeCategory, setActiveCategory] = useState('movies');
  const [trailerState, setTrailerState] = useState<{ isOpen: boolean; url: string; title: string }>({
    isOpen: false,
    url: '',
    title: '',
  });

  const [selectedItemDetail, setSelectedItemDetail] = useState<{
    type: 'movie' | 'event';
    item: Movie | LiveEvent;
  } | null>(null);

  // TanStack Query for Landing Page Data
  const { data: banners = [] } = useQuery({
    queryKey: ['heroBanners'],
    queryFn: eventService.getHeroBanners,
  });

  const { data: movies = [] } = useQuery({
    queryKey: ['recommendedMovies', selectedCity.id],
    queryFn: () => eventService.getRecommendedMovies(selectedCity.id),
  });

  const { data: liveEvents = [] } = useQuery({
    queryKey: ['liveEvents', selectedCity.id],
    queryFn: () => eventService.getLiveEvents(undefined, selectedCity.id),
  });

  const { data: cinemaChains = [] } = useQuery({
    queryKey: ['cinemaChains'],
    queryFn: eventService.getCinemaChains,
  });

  const { data: offers = [] } = useQuery({
    queryKey: ['offers'],
    queryFn: eventService.getOffers,
  });

  const handleOpenTrailer = (trailerUrl: string, title: string) => {
    setTrailerState({ isOpen: true, url: trailerUrl, title });
  };

  const handleSelectMovie = (movie: Movie) => {
    setSelectedItemDetail({ type: 'movie', item: movie });
  };

  const handleSelectEvent = (event: LiveEvent) => {
    setSelectedItemDetail({ type: 'event', item: event });
  };

  const handleBookNowBanner = (banner: HeroBanner) => {
    if (banner.type === 'movie') {
      const found = movies.find(m => m.id === banner.targetId) || movies[0];
      if (found) handleSelectMovie(found);
    } else {
      const found = liveEvents.find(e => e.id === banner.targetId) || liveEvents[0];
      if (found) handleSelectEvent(found);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans selection:bg-red-500 selection:text-white">
      
      {/* Header Navigation */}
      <Navbar onSelectMovie={handleSelectMovie} onSelectEvent={handleSelectEvent} />
      
      {/* Category Strip */}
      <CategoryBar activeCategory={activeCategory} onSelectCategory={setActiveCategory} />

      {/* Main Feature Content */}
      <main className="flex-1">
        
        {/* Hero Carousel */}
        <HeroCarousel
          banners={banners}
          onOpenTrailer={handleOpenTrailer}
          onBookNow={handleBookNowBanner}
        />

        {/* Recommended Movies Section */}
        <RecommendedMovies
          movies={movies}
          onSelectMovie={handleSelectMovie}
          onOpenTrailer={handleOpenTrailer}
        />

        {/* Stream Exclusive Section */}
        <StreamBanner />

        {/* Live Events & Concerts Section */}
        <LiveEventsSection
          events={liveEvents}
          onSelectEvent={handleSelectEvent}
        />

        {/* Bank Offers Carousel */}
        <OffersBanner offers={offers} />

        {/* Cinema Partners & Formats */}
        <CinemaChains chains={cinemaChains} />

        {/* Why Choose ShowTix Platform Features */}
        <WhyChooseUsSection />

        {/* Live Platform Stats */}
        <StatsSection />

        {/* Customer Testimonials */}
        <TestimonialsSection />

        {/* App Download & Partner Call to Action */}
        <CallToActionSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <CitySelectorModal />
      <AuthModal />
      <TrailerModal
        isOpen={trailerState.isOpen}
        onClose={() => setTrailerState((prev) => ({ ...prev, isOpen: false }))}
        trailerUrl={trailerState.url}
        title={trailerState.title}
      />

      {/* Quick Booking Preview Drawer / Modal */}
      {selectedItemDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4 text-white shadow-2xl">
            <button
              onClick={() => setSelectedItemDetail(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800"
            >
              ✕
            </button>

            <div className="flex gap-4 items-center">
              <img
                src={selectedItemDetail.item.posterUrl}
                alt={selectedItemDetail.item.title}
                className="w-20 h-28 object-cover rounded-xl shrink-0"
              />
              <div className="space-y-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-600 text-white uppercase">
                  {selectedItemDetail.type}
                </span>
                <h3 className="text-xl font-bold">{selectedItemDetail.item.title}</h3>
                {'languages' in selectedItemDetail.item && (
                  <p className="text-xs text-zinc-400">
                    {selectedItemDetail.item.languages.join(', ')} • {selectedItemDetail.item.durationMinutes} mins
                  </p>
                )}
                {'venue' in selectedItemDetail.item && (
                  <p className="text-xs text-amber-400 font-medium">
                    {selectedItemDetail.item.venue}, {selectedItemDetail.item.cityName}
                  </p>
                )}
                <div className="text-sm font-extrabold text-white pt-1">
                  Starting at ₹{selectedItemDetail.item.startingPrice}
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed border-t border-zinc-800 pt-3">
              {'description' in selectedItemDetail.item
                ? selectedItemDetail.item.description
                : `Join us for ${selectedItemDetail.item.title} live in ${selectedItemDetail.item.cityName}!`}
            </p>

            <div className="pt-2 flex gap-3">
              <button
                onClick={() => {
                  alert(`Proceeding to Seat Selection for "${selectedItemDetail.item.title}"! (Next Feature)`);
                  setSelectedItemDetail(null);
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 font-bold text-sm transition shadow-lg shadow-red-600/30"
              >
                Proceed to Select Seats
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
