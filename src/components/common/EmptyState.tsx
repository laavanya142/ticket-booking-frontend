import React from 'react';
import { LucideIcon, Inbox } from 'lucide-react';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon = Inbox,
  title,
  description,
  actionLabel,
  onAction,
  actionHref,
  className = '',
}) => {
  return (
    <div
      className={`bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-4 max-w-xl mx-auto shadow-xl ${className}`}
    >
      <div className="w-16 h-16 rounded-2xl bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center text-zinc-400 shadow-inner">
        <Icon className="w-8 h-8 text-zinc-400" />
      </div>

      <div className="space-y-1.5">
        <h3 className="text-lg font-black text-white">{title}</h3>
        <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">{description}</p>
      </div>

      {(actionLabel && (onAction || actionHref)) && (
        <div className="pt-2">
          {actionHref ? (
            <a
              href={actionHref}
              className="px-6 py-2.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/20 transition inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              {actionLabel}
            </a>
          ) : (
            <button
              onClick={onAction}
              className="px-6 py-2.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/20 transition inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer"
            >
              {actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
