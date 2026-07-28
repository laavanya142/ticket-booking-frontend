import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message = 'Failed to load data from microservices. Please verify your connection or try again.',
  onRetry,
  className = '',
}) => {
  return (
    <div
      className={`bg-red-500/10 border border-red-500/20 rounded-3xl p-8 text-center flex flex-col items-center justify-center space-y-4 max-w-xl mx-auto shadow-xl ${className}`}
    >
      <div className="w-14 h-14 rounded-2xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400">
        <AlertTriangle className="w-7 h-7" />
      </div>

      <div className="space-y-1">
        <h3 className="text-base font-black text-white">{title}</h3>
        <p className="text-xs text-zinc-400 max-w-md mx-auto">{message}</p>
      </div>

      {onRetry && (
        <button
          onClick={onRetry}
          className="px-5 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-white font-bold text-xs transition inline-flex items-center gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <RefreshCw className="w-3.5 h-3.5 text-red-500" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};
