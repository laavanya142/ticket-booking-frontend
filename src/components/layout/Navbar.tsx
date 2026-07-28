import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin, ChevronDown, User, Bell, Ticket, LogOut, Menu, X, Sparkles, Film, Music, Shield } from 'lucide-react';
import { useLocation } from '../../context/LocationContext';
import { useAuth } from '../../context/AuthContext';
import { eventService } from '../../services/apiClient';
import { Movie, LiveEvent } from '../../features/landing/types/landing.types';
import { UserAvatar } from '../common/UserAvatar';

interface NavbarProps {
  onSelectMovie?: (movie: Movie) => void;
  onSelectEvent?: (event: LiveEvent) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSelectMovie, onSelectEvent }) => {
  const { selectedCity, openLocationModal } = useLocation();
  const { user, openAuthModal, logout } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ movies: Movie[]; events: LiveEvent[] }>({ movies: [], events: [] });
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Search autocomplete handler
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSearchResults({ movies: [], events: [] });
      setShowSearchResults(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      const results = await eventService.searchAll(searchQuery);
      setSearchResults(results);
      setIsSearching(false);
      setShowSearchResults(true);
    }, 250);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Click outside listener for search results
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo & Location */}
          <div className="flex items-center gap-6">
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-red-700 via-red-600 to-amber-500 flex items-center justify-center shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform">
                <Ticket className="w-5 h-5 text-white -rotate-12" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight leading-none text-white">
                  SHOW<span className="text-red-500">TIX</span>
                </span>
                <span className="text-[10px] text-zinc-400 font-medium tracking-wider">EVENTS & MOVIES</span>
              </div>
            </a>

            {/* City Selector Button */}
            <button
              onClick={openLocationModal}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-200 transition"
            >
              <MapPin className="w-3.5 h-3.5 text-red-500" />
              <span>{selectedCity.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
            </button>

            {/* Quick Explore Link */}
            <a
              href="/events"
              className="hidden lg:flex items-center gap-1 text-xs font-bold text-zinc-300 hover:text-red-400 transition ml-2"
            >
              Explore Events
            </a>
          </div>

          {/* Search Bar with Live Autocomplete */}
          <div ref={searchContainerRef} className="relative flex-1 max-w-xl hidden md:block">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                placeholder="Search for Movies, Events, Plays, Sports & Activities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => {
                  if (searchResults.movies.length || searchResults.events.length) {
                    setShowSearchResults(true);
                  }
                }}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500/70 focus:bg-zinc-900 transition"
              />
              {isSearching && (
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
              )}
            </div>

            {/* Autocomplete Results Dropdown */}
            {showSearchResults && (searchResults.movies.length > 0 || searchResults.events.length > 0) && (
              <div className="absolute top-full left-0 right-0 mt-2 rounded-xl bg-zinc-900 border border-zinc-800 shadow-2xl overflow-hidden max-h-96 overflow-y-auto z-50 custom-scrollbar">
                {searchResults.movies.length > 0 && (
                  <div className="p-2 border-b border-zinc-800">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-red-400 uppercase tracking-wider">
                      <Film className="w-3.5 h-3.5" /> Movies ({searchResults.movies.length})
                    </div>
                    {searchResults.movies.map((movie) => (
                      <button
                        key={movie.id}
                        onClick={() => {
                          if (onSelectMovie) onSelectMovie(movie);
                          setShowSearchResults(false);
                          setSearchQuery('');
                        }}
                        className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 text-left transition"
                      >
                        <img src={movie.posterUrl} alt={movie.title} className="w-10 h-12 object-cover rounded" />
                        <div>
                          <div className="text-sm font-semibold text-white">{movie.title}</div>
                          <div className="text-xs text-zinc-400">
                            {movie.genres.join(', ')} • ⭐ {movie.rating}/10
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.events.length > 0 && (
                  <div className="p-2">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
                      <Music className="w-3.5 h-3.5" /> Events & Shows ({searchResults.events.length})
                    </div>
                    {searchResults.events.map((event) => (
                      <button
                        key={event.id}
                        onClick={() => {
                          if (onSelectEvent) onSelectEvent(event);
                          setShowSearchResults(false);
                          setSearchQuery('');
                        }}
                        className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 text-left transition"
                      >
                        <img src={event.posterUrl} alt={event.title} className="w-10 h-12 object-cover rounded" />
                        <div>
                          <div className="text-sm font-semibold text-white">{event.title}</div>
                          <div className="text-xs text-zinc-400">
                            {event.venue}, {event.cityName} • ₹{event.startingPrice} onwards
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User Controls & Actions */}
          <div className="flex items-center gap-3">
            
            {/* Location button mobile */}
            <button
              onClick={openLocationModal}
              className="sm:hidden flex items-center gap-1 p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300"
            >
              <MapPin className="w-4 h-4 text-red-500" />
              <span className="max-w-[70px] truncate">{selectedCity.name}</span>
            </button>

            {/* Notifications Popover Trigger */}
            <div className="relative">
              <button
                onClick={() => setShowNotificationMenu(!showNotificationMenu)}
                className="relative p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              </button>

              {showNotificationMenu && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl bg-zinc-900 border border-zinc-800 shadow-2xl p-4 z-50 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                    <span className="font-bold text-white">Notifications</span>
                    <span className="text-[10px] text-zinc-400 font-semibold uppercase">2 Recent</span>
                  </div>
                  <div className="space-y-3 pt-3">
                    <div className="flex items-start gap-2.5 p-2 rounded-lg bg-zinc-800/60">
                      <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-white">Coldplay Extra Tickets Added!</div>
                        <div className="text-zinc-400 text-[11px]">Limited lounge seats unlocked for DY Patil Stadium concert.</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 p-2 rounded-lg bg-zinc-800/60">
                      <Ticket className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-white">50% Off ICICI Card Coupon</div>
                        <div className="text-zinc-400 text-[11px]">Use code ICICITIX20 at checkout for weekend movies.</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Auth / Profile Button */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 p-1 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition cursor-pointer pr-2.5"
                >
                  <UserAvatar name={user.name} avatarUrl={user.avatarUrl} size="sm" />
                  <span className="text-xs font-semibold text-white max-w-[100px] truncate hidden sm:inline">
                    {user.name}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl bg-zinc-900 border border-zinc-800 shadow-2xl p-2 z-50">
                    <div className="px-3 py-2 border-b border-zinc-800">
                      <div className="font-bold text-sm text-white">{user.name}</div>
                      <div className="text-xs text-zinc-400 truncate">{user.email}</div>
                    </div>
                    <div className="py-1 space-y-0.5">
                      <a
                        href="/profile"
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white rounded-lg transition"
                      >
                        <User className="w-4 h-4 text-red-400" /> Account Profile
                      </a>
                      <a
                        href="/booking-history"
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white rounded-lg transition"
                      >
                        <Ticket className="w-4 h-4 text-emerald-400" /> Your Bookings
                      </a>
                      <a
                        href="/admin"
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white rounded-lg transition"
                      >
                        <Shield className="w-4 h-4 text-amber-400" /> Admin Dashboard
                      </a>
                    </div>
                    <div className="pt-1 border-t border-zinc-800">
                      <button
                        onClick={() => {
                          logout();
                          setShowUserMenu(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/10 rounded-lg transition cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                href="/login"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-xs transition shadow-md shadow-red-600/20"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </a>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 md:hidden"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Expandable */}
        <div className="md:hidden py-2 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search Movies, Concerts, Comedy..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
