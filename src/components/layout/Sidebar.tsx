'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as Icons from 'lucide-react';
import { cn } from '@/utils';
import { SIDEBAR_ITEMS, ANIMATION_DURATION } from '@/constants';
import { useAppStore } from '@/store/app';
import { Badge } from '../ui/Card';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar } = useAppStore();

  const sidebarVariants = {
    open: {
      width: '240px',
      transition: { duration: ANIMATION_DURATION.NORMAL },
    },
    closed: {
      width: '80px',
      transition: { duration: ANIMATION_DURATION.NORMAL },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05, duration: ANIMATION_DURATION.NORMAL },
    }),
  };

  return (
    <motion.aside
      className="fixed left-0 top-0 h-screen bg-gradient-to-b from-gray-900 to-gray-800 border-r border-gray-700 z-40"
      initial={false}
      animate={sidebarOpen ? 'open' : 'closed'}
      variants={sidebarVariants}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center justify-center h-16 border-b border-gray-700">
          <motion.div
            className="text-white font-bold text-xl"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: ANIMATION_DURATION.FAST }}
          >
            {sidebarOpen ? 'OMS' : '◈'}
          </motion.div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          <AnimatePresence>
            {SIDEBAR_ITEMS.map((item, index) => {
              const isActive = pathname.startsWith(item.href);
              const Icon = Icons[item.icon as keyof typeof Icons] as any;

              return (
                <motion.div
                  key={item.id}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={itemVariants}
                >
                  <Link href={item.href}>
                    <motion.div
                      className={cn(
                        'flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 mb-2 relative group',
                        isActive
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                      )}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: ANIMATION_DURATION.FAST }}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />

                      {sidebarOpen && (
                        <motion.span
                          className="text-sm font-medium flex-1"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.1 }}
                        >
                          {item.label}
                        </motion.span>
                      )}

                      {item.badge && (
                        <motion.span
                          className={cn(
                            'text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center',
                            isActive
                              ? 'bg-white text-blue-600'
                              : 'bg-red-600 text-white'
                          )}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        >
                          {item.badge}
                        </motion.span>
                      )}

                      {isActive && (
                        <motion.div
                          className="absolute right-0 w-1 h-6 bg-white rounded-l-full"
                          layoutId="activeIndicator"
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                      )}
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </nav>

        {/* Toggle Button */}
        <motion.button
          onClick={toggleSidebar}
          className="flex items-center justify-center w-full h-12 border-t border-gray-700 text-gray-400 hover:text-white transition-colors"
          whileHover={{ backgroundColor: 'rgba(55, 65, 81, 0.5)' }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            animate={{ rotate: sidebarOpen ? 0 : 180 }}
            transition={{ duration: ANIMATION_DURATION.NORMAL }}
          >
            <Icons.ChevronLeft className="w-5 h-5" />
          </motion.div>
        </motion.button>
      </div>
    </motion.aside>
  );
};
