import React from 'react';
import { Film, Tv, Music, Theater, Trophy, Sparkles, Tag, Gift, Radio } from 'lucide-react';

interface CategoryBarProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategoryBar: React.FC<CategoryBarProps> = ({ activeCategory, onSelectCategory }) => {
  const categories = [
    { id: 'movies', label: 'Movies', icon: Film },
    { id: 'stream', label: 'Stream', icon: Tv },
    { id: 'events', label: 'Events', icon: Music },
    { id: 'plays', label: 'Plays', icon: Theater },
    { id: 'sports', label: 'Sports', icon: Trophy },
    { id: 'activities', label: 'Activities', icon: Sparkles },
  ];

  return (
    <nav className="bg-zinc-900 border-b border-zinc-800 text-zinc-300 text-xs font-semibold overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-11 gap-6">
        
        {/* Main Category Tabs */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`relative flex items-center gap-2 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
                  isActive
                    ? 'bg-red-600 text-white font-bold shadow-md shadow-red-600/20'
                    : 'text-zinc-300 hover:text-white hover:bg-zinc-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Secondary Services Links */}
        <div className="hidden lg:flex items-center gap-5 text-zinc-400 shrink-0 text-xs">
          <a
            href="#list-your-show"
            className="flex items-center gap-1.5 hover:text-white transition"
          >
            <Radio className="w-3.5 h-3.5 text-red-500" />
            <span>ListYourShow</span>
          </a>
          <a
            href="#offers"
            className="flex items-center gap-1.5 hover:text-white transition"
          >
            <Tag className="w-3.5 h-3.5 text-amber-500" />
            <span>Offers</span>
          </a>
          <a
            href="#gift-cards"
            className="flex items-center gap-1.5 hover:text-white transition"
          >
            <Gift className="w-3.5 h-3.5 text-purple-400" />
            <span>Gift Cards</span>
          </a>
        </div>
      </div>
    </nav>
  );
};
