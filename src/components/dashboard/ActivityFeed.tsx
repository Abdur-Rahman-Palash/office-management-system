'use client';

import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Card, Badge } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { formatTime } from '@/utils';
import { ActivityFeed } from '@/types';
import { ANIMATION_DURATION, ANIMATION_VARIANTS } from '@/constants';

const getAvatarStatus = (employeeStatus: string): 'online' | 'offline' | 'busy' | 'away' => {
  switch (employeeStatus) {
    case 'active':
      return 'online';
    case 'inactive':
      return 'offline';
    case 'on-leave':
      return 'away';
    default:
      return 'offline';
  }
};

interface ActivityFeedProps {
  activities: ActivityFeed[];
}

const iconMap: Record<string, keyof typeof Icons> = {
  CheckCircle: 'CheckCircle',
  Zap: 'Zap',
  MessageSquare: 'MessageSquare',
  User: 'User',
  UserPlus: 'UserPlus',
};

export const ActivityFeedComponent: React.FC<ActivityFeedProps> = ({
  activities,
}) => {
  return (
    <Card className="lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Activity Feed</h2>
        <motion.button
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          whileHover={{ x: 4 }}
        >
          View All →
        </motion.button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon =
            (Icons[iconMap[activity.icon] as keyof typeof Icons] as any) || Icons.Zap;

          return (
            <motion.div
              key={activity.id}
              className="flex gap-4 pb-4 border-b border-gray-100 last:pb-0 last:border-b-0"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={index}
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: (i: number) => ({
                  opacity: 1,
                  x: 0,
                  transition: {
                    delay: i * 0.05,
                    duration: ANIMATION_DURATION.NORMAL,
                  },
                }),
              }}
            >
              <motion.div
                className="flex-shrink-0"
                whileHover={{ scale: 1.2 }}
              >
                <Avatar
                  src={activity.user.avatar}
                  alt={activity.user.name}
                  size="sm"
                  status={getAvatarStatus(activity.user.status)}
                />
              </motion.div>

              <div className="flex-1 min-w-0">
                <motion.p className="text-sm text-gray-900">
                  <span className="font-semibold">{activity.user.name}</span>
                  {' ' + activity.action + ' '}
                  <span className="font-semibold text-blue-600">
                    {activity.target}
                  </span>
                </motion.p>
                <p className="text-xs text-gray-500 mt-1">
                  {formatTime(activity.timestamp)}
                </p>
              </div>

              <motion.div
                className="flex-shrink-0 text-gray-400"
                whileHover={{ scale: 1.2, color: '#3B82F6' }}
              >
                <Icon className="w-5 h-5" />
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
};
