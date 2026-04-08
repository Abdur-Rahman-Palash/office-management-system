'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';
import { mockCurrentUser } from '@/lib/mock-data';
import { ANIMATION_DURATION, ANIMATION_VARIANTS } from '@/constants';

interface Toggle {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

export default function SettingsPage() {
  const [notificationSettings, setNotificationSettings] = useState<Toggle[]>([
    {
      id: 'email',
      label: 'Email Notifications',
      description: 'Receive updates via email',
      enabled: true,
    },
    {
      id: 'push',
      label: 'Push Notifications',
      description: 'Get browser notifications',
      enabled: true,
    },
    {
      id: 'chat',
      label: 'Chat Notifications',
      description: 'Notifications for messages',
      enabled: false,
    },
    {
      id: 'updates',
      label: 'System Updates',
      description: 'Important system announcements',
      enabled: true,
    },
  ]);

  const toggleNotification = (id: string) => {
    setNotificationSettings((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n))
    );
  };

  const roles = [
    {
      name: 'Admin',
      color: 'text-red-600',
      permissions: [
        'Manage users',
        'View reports',
        'Configure settings',
        'Access logs',
      ],
    },
    {
      name: 'Manager',
      color: 'text-blue-600',
      permissions: ['View team', 'Assign tasks', 'Approve leaves'],
    },
    {
      name: 'Employee',
      color: 'text-green-600',
      permissions: ['View tasks', 'Submit leaves', 'Update profile'],
    },
  ];

  return (
    <MainLayout title="Settings" showSearch={false}>
      <div className="max-w-4xl space-y-8">
        {/* Profile Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={ANIMATION_VARIANTS.fadeInUp}
          transition={{ duration: ANIMATION_DURATION.NORMAL }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Profile</h2>
          <Card className="flex items-start gap-6">
            <motion.div
              className="flex-shrink-0"
              whileHover={{ scale: 1.1 }}
            >
              <Avatar
                src={mockCurrentUser.avatar}
                alt={mockCurrentUser.name}
                size="xl"
                status="online"
              />
            </motion.div>

            <div className="flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <Input label="Full Name" defaultValue={mockCurrentUser.name} />
                <Input label="Email" defaultValue={mockCurrentUser.email} />
                <Input label="Department" defaultValue={mockCurrentUser.department} />
                <Input label="Role" defaultValue={mockCurrentUser.role} />
              </div>

              <div className="flex gap-2">
                <Button variant="primary">Save Changes</Button>
                <Button variant="secondary">Cancel</Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Notification Settings */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={ANIMATION_VARIANTS.fadeInUp}
          transition={{ delay: 0.1, duration: ANIMATION_DURATION.NORMAL }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Notifications
          </h2>
          <Card className="space-y-4">
            {notificationSettings.map((setting, index) => (
              <motion.div
                key={setting.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: index * 0.05,
                  duration: ANIMATION_DURATION.NORMAL,
                }}
                whileHover={{ backgroundColor: '#F9FAFB' }}
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{setting.label}</p>
                  <p className="text-sm text-gray-600">{setting.description}</p>
                </div>

                <motion.button
                  onClick={() => toggleNotification(setting.id)}
                  className={`relative w-14 h-8 rounded-full transition-colors ${
                    setting.enabled ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                  animate={{ backgroundColor: setting.enabled ? '#10B981' : '#D1D5DB' }}
                >
                  <motion.div
                    className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full"
                    animate={{ x: setting.enabled ? 24 : 0 }}
                    transition={{ type: 'spring', damping: 20 }}
                  />
                </motion.button>
              </motion.div>
            ))}
          </Card>
        </motion.div>

        {/* Role Management */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={ANIMATION_VARIANTS.fadeInUp}
          transition={{ delay: 0.2, duration: ANIMATION_DURATION.NORMAL }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">roles & Permissions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roles.map((role, index) => (
              <motion.div
                key={role.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.1,
                  duration: ANIMATION_DURATION.NORMAL,
                }}
              >
                <Card hover="lift">
                  <div className="flex items-center gap-2 mb-4">
                    <Icons.Shield className={`w-5 h-5 ${role.color}`} />
                    <h3 className={`font-bold text-lg ${role.color}`}>
                      {role.name}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    {role.permissions.map((permission, pIndex) => (
                      <motion.div
                        key={permission}
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: pIndex * 0.05,
                          duration: ANIMATION_DURATION.FAST,
                        }}
                      >
                        <Icons.Check className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-gray-700">
                          {permission}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Security & Privacy */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={ANIMATION_VARIANTS.fadeInUp}
          transition={{ delay: 0.3, duration: ANIMATION_DURATION.NORMAL }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Security & Privacy
          </h2>
          <Card className="space-y-4">
            <motion.div
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
              whileHover={{ backgroundColor: '#F9FAFB' }}
            >
              <div className="flex items-start gap-3">
                <Icons.Lock className="w-5 h-5 text-gray-600 mt-1" />
                <div>
                  <p className="font-medium text-gray-900">Change Password</p>
                  <p className="text-sm text-gray-600">
                    Update your password regularly
                  </p>
                </div>
              </div>
              <Icons.ChevronRight className="w-5 h-5 text-gray-400" />
            </motion.div>

            <motion.div
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
              whileHover={{ backgroundColor: '#F9FAFB' }}
            >
              <div className="flex items-start gap-3">
                <Icons.Smartphone className="w-5 h-5 text-gray-600 mt-1" />
                <div>
                  <p className="font-medium text-gray-900">
                    Two-Factor Authentication
                  </p>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    Enabled
                  </p>
                </div>
              </div>
              <Icons.ChevronRight className="w-5 h-5 text-gray-400" />
            </motion.div>

            <motion.div
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
              whileHover={{ backgroundColor: '#F9FAFB' }}
            >
              <div className="flex items-start gap-3">
                <Icons.Activity className="w-5 h-5 text-gray-600 mt-1" />
                <div>
                  <p className="font-medium text-gray-900">Activity Logs</p>
                  <p className="text-sm text-gray-600">
                    View login and system activity
                  </p>
                </div>
              </div>
              <Icons.ChevronRight className="w-5 h-5 text-gray-400" />
            </motion.div>
          </Card>
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={ANIMATION_VARIANTS.fadeInUp}
          transition={{ delay: 0.4, duration: ANIMATION_DURATION.NORMAL }}
        >
          <h2 className="text-2xl font-bold text-red-600 mb-4">Danger Zone</h2>
          <Card className="border border-red-200 bg-red-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-red-900">Delete Account</p>
                <p className="text-sm text-red-700">
                  Permanently delete your account and data
                </p>
              </div>
              <Button variant="danger">Delete</Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </MainLayout>
  );
}
