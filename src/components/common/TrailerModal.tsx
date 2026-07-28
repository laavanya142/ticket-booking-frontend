import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Film } from 'lucide-react';

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  trailerUrl: string;
  title: string;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({ isOpen, onClose, trailerUrl, title }) => {
  if (!isOpen) return null;

  // Convert watch URL to embed URL if needed
  let embedUrl = trailerUrl;
  if (trailerUrl.includes('watch?v=')) {
    embedUrl = trailerUrl.replace('watch?v=', 'embed/');
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-zinc-950 border border-zinc-800 text-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/90">
            <div className="flex items-center gap-2">
              <Film className="w-5 h-5 text-red-500" />
              <h3 className="text-base font-bold text-white truncate">{title} — Official Trailer</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
              aria-label="Close trailer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Player Container */}
          <div className="relative aspect-video w-full bg-black">
            <iframe
              src={`${embedUrl}?autoplay=1&rel=0`}
              title={`${title} Trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
