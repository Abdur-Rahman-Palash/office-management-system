'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn, getInitials } from '@/utils';
import { ANIMATION_DURATION } from '@/constants';

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'busy' | 'away';
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    { src, alt = 'Avatar', initials, size = 'md', status, className, ...props },
    ref
  ) => {
    const sizes = {
      xs: 'w-6 h-6 text-xs',
      sm: 'w-8 h-8 text-sm',
      md: 'w-10 h-10 text-base',
      lg: 'w-12 h-12 text-lg',
      xl: 'w-16 h-16 text-2xl',
    };

    const statusColors = {
      online: 'bg-green-500',
      offline: 'bg-gray-400',
      busy: 'bg-red-500',
      away: 'bg-amber-500',
    };

  const initials_ = initials || getInitials(alt);

  const { onDragStart, onDragEnd, ...restProps } = props as any;

  return (
    <motion.div
      ref={ref}
      className={cn('relative inline-block', className)}
      whileHover={{ scale: 1.1 }}
      transition={{ duration: ANIMATION_DURATION.FAST }}
      {...restProps}
    >
        <div
          className={cn(
            'flex items-center justify-center rounded-full font-semibold bg-gradient-to-br from-blue-400 to-blue-600 text-white overflow-hidden',
            sizes[size]
          )}
        >
          {src ? (
            <img
              src={src}
              alt={alt}
              className="w-full h-full object-cover"
            />
          ) : (
            <span>{initials_}</span>
          )}
        </div>
        {status && (
          <div
            className={cn(
              'absolute bottom-0 right-0 rounded-full border-2 border-white',
              size === 'xl'
                ? 'w-4 h-4'
                : size === 'lg'
                  ? 'w-3 h-3'
                  : 'w-2.5 h-2.5',
              statusColors[status]
            )}
          />
        )}
      </motion.div>
    );
  }
);

Avatar.displayName = 'Avatar';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
}

export const Loader: React.FC<LoaderProps> = ({ size = 'md' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <motion.div
      className={cn('rounded-full border-2 border-gray-300 border-t-blue-600', sizes[size])}
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    />
  );
};

Loader.displayName = 'Loader';
