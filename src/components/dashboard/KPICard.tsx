'use client';

import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Card, Badge } from '../ui/Card';
import { cn } from '@/utils';
import { KPICard as KPICardType } from '@/types';
import { ANIMATION_DURATION, ANIMATION_VARIANTS } from '@/constants';

interface KPICardProps {
  card: KPICardType;
  index?: number;
}

export const KPICard: React.FC<KPICardProps> = ({ card, index = 0 }) => {
  const Icon = Icons[card.icon as keyof typeof Icons] as any;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={index}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: {
            delay: i * 0.1,
            duration: ANIMATION_DURATION.NORMAL,
          },
        }),
      }}
    >
      <Card
        className={cn(
          'bg-gradient-to-br',
          card.color,
          'cursor-pointer overflow-hidden'
        )}
        hover="lift"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 mb-2">
              {card.title}
            </p>
            <p className="text-3xl font-bold text-gray-900 mb-4">
              {card.value}
            </p>
            <motion.div
              className={cn(
                'inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm font-semibold',
                card.isPositive
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              )}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 500,
                damping: 30,
                delay: 0.3,
              }}
            >
              {card.isPositive ? (
                <Icons.TrendingUp className="w-4 h-4" />
              ) : (
                <Icons.TrendingDown className="w-4 h-4" />
              )}
              <span>{Math.abs(card.change)}%</span>
            </motion.div>
          </div>
          <motion.div
            className="text-blue-600/30"
            animate={{ rotate: 360 }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            whileHover={{ scale: 1.2 }}
          >
            <Icon className="w-12 h-12" />
          </motion.div>
        </div>
      </Card>
    </motion.div>
  );
};
