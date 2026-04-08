'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useAppStore } from '@/store/app';
import { ANIMATION_DURATION } from '@/constants';

interface MainLayoutProps {
  children: React.ReactNode;
  title?: string;
  showSearch?: boolean;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  title,
  showSearch = true,
}) => {
  const { sidebarOpen } = useAppStore();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <motion.main
        className="transition-all duration-300"
        style={{
          marginLeft: sidebarOpen ? '240px' : '80px',
          marginTop: '64px',
          minHeight: 'calc(100vh - 64px)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: ANIMATION_DURATION.NORMAL }}
      >
        {/* Header */}
        <Header title={title} showSearch={showSearch} />

        {/* Page Content */}
        <motion.div
          className="p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: ANIMATION_DURATION.NORMAL }}
        >
          {children}
        </motion.div>
      </motion.main>
    </div>
  );
};
