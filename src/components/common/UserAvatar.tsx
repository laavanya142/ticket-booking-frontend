import React from 'react';

interface UserAvatarProps {
  name?: string;
  avatarUrl?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  name = 'User',
  avatarUrl,
  className = '',
  size = 'md',
}) => {
  const getInitials = (str: string) => {
    const parts = str.trim().split(' ').filter(Boolean);
    if (parts.length === 0) return 'U';
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const initials = getInitials(name);

  const sizeClasses = {
    sm: 'w-7 h-7 text-xs font-black',
    md: 'w-9 h-9 text-sm font-black',
    lg: 'w-20 h-20 text-2xl font-black',
  };

  const isAiStockPhoto =
    avatarUrl &&
    (avatarUrl.includes('unsplash.com/photo-1534528741775') ||
      avatarUrl.includes('unsplash.com/photo-1535713875002') ||
      avatarUrl.includes('images.unsplash.com'));

  if (avatarUrl && !isAiStockPhoto) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className={`rounded-xl object-cover border border-zinc-800 ${sizeClasses[size]} ${className}`}
      />
    );
  }

  return (
    <div
      className={`rounded-xl bg-gradient-to-tr from-red-600 via-red-500 to-amber-500 text-white flex items-center justify-center font-black tracking-wider shadow-md shrink-0 border border-red-400/30 ${sizeClasses[size]} ${className}`}
      title={name}
    >
      {initials}
    </div>
  );
};
