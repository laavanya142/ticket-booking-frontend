import React from 'react';

interface EventSkeletonProps {
  viewMode?: 'grid' | 'list';
  count?: number;
}

export const EventSkeleton: React.FC<EventSkeletonProps> = ({ viewMode = 'grid', count = 8 }) => {
  return (
    <div
      className={
        viewMode === 'grid'
          ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6'
          : 'flex flex-col gap-4'
      }
    >
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className={`animate-pulse rounded-2xl bg-zinc-900 border border-zinc-800/80 overflow-hidden ${
            viewMode === 'list' ? 'flex flex-row p-3 gap-4 items-center' : 'flex flex-col'
          }`}
        >
          {viewMode === 'grid' ? (
            <>
              <div className="w-full aspect-[2/3] bg-zinc-800/60" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-zinc-800 rounded w-3/4" />
                <div className="h-3 bg-zinc-800/60 rounded w-1/2" />
                <div className="flex gap-2 pt-1">
                  <div className="h-5 bg-zinc-800/80 rounded-full w-12" />
                  <div className="h-5 bg-zinc-800/80 rounded-full w-16" />
                </div>
                <div className="pt-2 flex justify-between items-center">
                  <div className="h-4 bg-zinc-800 rounded w-16" />
                  <div className="h-8 bg-zinc-800 rounded-lg w-20" />
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="w-24 h-32 rounded-xl bg-zinc-800/60 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-5 bg-zinc-800 rounded w-1/2" />
                <div className="h-3 bg-zinc-800/60 rounded w-1/3" />
                <div className="flex gap-2 pt-2">
                  <div className="h-5 bg-zinc-800/80 rounded-full w-16" />
                  <div className="h-5 bg-zinc-800/80 rounded-full w-20" />
                </div>
              </div>
              <div className="pr-2 space-y-2 text-right">
                <div className="h-5 bg-zinc-800 rounded w-16 ml-auto" />
                <div className="h-9 bg-zinc-800 rounded-xl w-24 ml-auto" />
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};
