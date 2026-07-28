import React, { useState } from 'react';
import { Star, Play, Heart, ChevronRight, Sparkles, Film, Ticket } from 'lucide-react';
import { Movie } from '../types/landing.types';
import { formatCompactNumber } from '../../../lib/utils';

interface RecommendedMoviesProps {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
  onOpenTrailer: (trailerUrl: string, title: string) => void;
}

export const RecommendedMovies: React.FC<RecommendedMoviesProps> = ({ movies, onSelectMovie, onOpenTrailer }) => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const filters = ['All', 'Hindi', 'English', 'Telugu', 'Tamil', 'IMAX 3D'];

  const safeMovies = Array.isArray(movies) ? movies : [];

  const filteredMovies = safeMovies.filter((m) => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'IMAX 3D') return m.formats.includes('IMAX 3D');
    return m.languages.includes(selectedFilter);
  });

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-8 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/80 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Film className="w-5 h-5 text-red-500" />
              <h2 className="text-2xl font-black tracking-tight text-white">Recommended Movies</h2>
            </div>
            <p className="text-xs text-zinc-400 mt-1">Trending cinema experiences near you</p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                  selectedFilter === filter
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {filteredMovies.map((movie) => {
            const isFav = !!favorites[movie.id];
            return (
              <div
                key={movie.id}
                onClick={() => onSelectMovie(movie)}
                className="group relative bg-zinc-900 border border-zinc-800/80 rounded-2xl overflow-hidden hover:border-zinc-700 transition duration-300 cursor-pointer flex flex-col justify-between"
              >
                {/* Poster Container */}
                <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-950">
                  <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition" />

                  {/* Promoted Tag */}
                  {movie.isPromoted && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-amber-500 text-zinc-950 shadow">
                      Promoted
                    </span>
                  )}

                  {/* Favorite Heart Button */}
                  <button
                    onClick={(e) => toggleFavorite(movie.id, e)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-zinc-950/60 hover:bg-zinc-950 text-white backdrop-blur transition"
                    aria-label="Add to favorites"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-red-500 text-red-500' : 'text-zinc-300'}`} />
                  </button>

                  {/* Rating Tag */}
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2.5 py-1 rounded-lg bg-zinc-950/80 backdrop-blur border border-zinc-800 text-xs">
                    <span className="flex items-center gap-1 font-bold text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {movie.rating}/10
                    </span>
                    <span className="text-[10px] text-zinc-400 font-medium">
                      {formatCompactNumber(movie.votesCount)} votes
                    </span>
                  </div>

                  {/* Hover Trailer Overlay Button */}
                  <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/50 opacity-0 group-hover:opacity-100 transition duration-300">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenTrailer(movie.trailerUrl, movie.title);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 text-white text-xs font-bold shadow-lg shadow-red-600/40 hover:scale-110 transition"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      Trailer
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="p-3 space-y-1.5">
                  <div className="flex items-start justify-between gap-1">
                    <h3 className="font-bold text-sm text-white line-clamp-1 group-hover:text-red-400 transition">
                      {movie.title}
                    </h3>
                    <span className="px-1.5 py-0.2 text-[9px] font-bold rounded bg-zinc-800 text-zinc-400 shrink-0">
                      {movie.ageRating}
                    </span>
                  </div>

                  <p className="text-[11px] text-zinc-400 line-clamp-1">
                    {movie.languages.join(', ')}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {movie.formats.slice(0, 2).map((fmt) => (
                      <span
                        key={fmt}
                        className="px-1.5 py-0.5 text-[9px] font-semibold rounded bg-zinc-800/80 text-zinc-300 border border-zinc-700/50"
                      >
                        {fmt}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => onSelectMovie(movie)}
                    className="w-full mt-2 py-2 rounded-xl bg-red-600/10 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/20 text-xs font-bold transition flex items-center justify-center gap-1"
                  >
                    <Ticket className="w-3.5 h-3.5" /> Book Tickets
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
