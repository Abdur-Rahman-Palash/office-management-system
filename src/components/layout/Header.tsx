'use client';

import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/utils';
import { Avatar } from '../ui/Avatar';
import { useAppStore } from '@/store/app';
import { mockCurrentUser } from '@/lib/mock-data';
import { ANIMATION_DURATION } from '@/constants';

interface HeaderProps {
  title?: string;
  showSearch?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  title = 'Dashboard',
  showSearch = true,
}) => {
  const { sidebarOpen } = useAppStore();
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);

  const handleSignOut = () => {
    // Add sign out logic here (clear auth, redirect, etc.)
    console.log('Signing out...');
    setShowProfileMenu(false);
    
    // Clear any auth tokens or user data
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    
    // Redirect to login page
    setTimeout(() => {
      window.location.href = '/login';
    }, 500);
  };

  const handleProfileClick = () => {
    setShowProfileMenu(false);
    // Navigation will be handled by Link component
  };

  const notificationBadge = 3;

  return (
    <motion.header
      className={cn(
        'fixed top-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-gray-200 z-30',
        'shadow-sm transition-all duration-300'
      )}
      style={{
        left: sidebarOpen ? '240px' : '80px',
      }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: ANIMATION_DURATION.NORMAL }}
    >
      <div className="h-full px-6 flex items-center justify-between gap-4">
        {/* Title and Search */}
        <div className="flex items-center gap-4 flex-1">
          <motion.h1
            className="text-xl font-semibold text-gray-900"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {title}
          </motion.h1>

          {showSearch && (
            <motion.div
              className="flex-1 max-w-xs"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="relative">
                <Icons.Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 border border-gray-200 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <motion.div
            className="relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative"
            >
              <Icons.Bell className="w-5 h-5 text-gray-600" />
              {notificationBadge > 0 && (
                <motion.span
                  className="absolute top-1 right-1 w-5 h-5 bg-red-600 text-white text-xs font-bold rounded-full flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                >
                  {notificationBadge}
                </motion.span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <motion.div
                className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden"
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: ANIMATION_DURATION.FAST }}
              >
                <div className="p-4 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-900">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                      whileHover={{ x: 4 }}
                    >
                      <p className="text-sm font-medium text-gray-900">
                        Notification {i}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        You have a new task assigned
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Settings */}
          <Link href="/settings">
            <motion.div
              className={cn(
                'p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer',
                pathname === '/settings' && 'bg-gray-100'
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icons.Settings className="w-5 h-5 text-gray-600" />
            </motion.div>
          </Link>

          {/* Divider */}
          <div className="w-px h-6 bg-gray-200" />

          {/* User Profile */}
          <motion.div className="relative">
            <motion.div
              className="flex items-center gap-3 cursor-pointer"
              whileHover={{ scale: 1.02 }}
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {mockCurrentUser.name}
                </p>
                <p className="text-xs text-gray-500">{mockCurrentUser.role}</p>
              </div>
              <Avatar
                src={mockCurrentUser.avatar}
                alt={mockCurrentUser.name}
                size="md"
                status={mockCurrentUser.status}
              />
            </motion.div>

            {/* Profile Dropdown */}
            {showProfileMenu && (
              <motion.div
                className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden"
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: ANIMATION_DURATION.FAST }}
              >
                <div className="p-3 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">
                    {mockCurrentUser.name}
                  </p>
                  <p className="text-xs text-gray-500">{mockCurrentUser.email}</p>
                </div>
                <div className="py-2">
                  <Link 
                    href="/employees" 
                    className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={handleProfileClick}
                  >
                    View Profile
                  </Link>
                  <Link 
                    href="/settings" 
                    className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    Settings
                  </Link>
                  <button 
                    type="button"
                    className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={handleSignOut}
                  >
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};
