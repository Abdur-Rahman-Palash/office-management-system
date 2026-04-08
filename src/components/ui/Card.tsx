'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils';
import { ANIMATION_VARIANTS, ANIMATION_DURATION } from '@/constants';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  animated?: boolean;
  hover?: 'lift' | 'glow' | 'scale';
  padding?: 'sm' | 'md' | 'lg';
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      animated = true,
      hover = 'lift',
      padding = 'md',
      className,
      ...props
    },
    ref
  ) => {
    const paddingClasses = {
      sm: 'p-3',
      md: 'p-6',
      lg: 'p-8',
    };

    const hoverClasses = {
      lift: 'hover:shadow-xl hover:-translate-y-1',
      glow: 'hover:shadow-2xl hover:shadow-blue-500/20',
      scale: 'hover:scale-[1.02]',
    };

    const baseClasses = cn(
      'bg-white rounded-xl border border-gray-200 transition-all duration-300',
      paddingClasses[padding],
      hoverClasses[hover],
      className
    );

    if (!animated) {
      return (
        <div ref={ref} className={baseClasses} {...props}>
          {children}
        </div>
      );
    }

    const { onDragStart, onDragEnd, onDrag, ...motionProps } = props as any;

    return (
      <motion.div
        ref={ref}
        className={baseClasses}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={ANIMATION_VARIANTS.fadeInUp}
        transition={{ duration: ANIMATION_DURATION.NORMAL }}
        {...motionProps}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'warning'
    | 'danger'
    | 'info';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-blue-100 text-blue-800 border-blue-200',
      secondary: 'bg-gray-100 text-gray-800 border-gray-200',
      success: 'bg-green-100 text-green-800 border-green-200',
      warning: 'bg-amber-100 text-amber-800 border-amber-200',
      danger: 'bg-red-100 text-red-800 border-red-200',
      info: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-3 py-1 text-sm',
      lg: 'px-4 py-1.5 text-base',
    };

    const { onDragStart, onDragEnd, onDrag, ...motionProps } = props as any;

    return (
      <motion.span
        ref={ref}
        className={cn(
          'inline-flex items-center font-medium rounded-full border',
          variants[variant],
          sizes[size],
          className
        )}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: ANIMATION_DURATION.FAST }}
        {...motionProps}
      >
        {children}
      </motion.span>
    );
  }
);

Badge.displayName = 'Badge';
