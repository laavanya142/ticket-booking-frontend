import React from 'react';

export type BadgeVariant =
  | 'red'
  | 'emerald'
  | 'amber'
  | 'blue'
  | 'purple'
  | 'zinc';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'zinc',
  size = 'sm',
  icon,
  className = '',
}) => {
  const variantStyles: Record<BadgeVariant, string> = {
    red: 'bg-red-500/10 text-red-400 border-red-500/30',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    zinc: 'bg-zinc-800/80 text-zinc-300 border-zinc-700/60',
  };

  const sizeStyles = {
    sm: 'text-[10px] px-2.5 py-0.5 rounded-full font-extrabold uppercase tracking-wider',
    md: 'text-xs px-3 py-1 rounded-full font-bold',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 border ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
