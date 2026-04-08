'use client';

import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { KPICard } from '@/components/dashboard/KPICard';
import { ActivityFeedComponent } from '@/components/dashboard/ActivityFeed';
import { mockKPIs, mockActivityFeed, mockChartData, mockTasks, mockCurrentUser } from '@/lib/mock-data';
import { ANIMATION_DURATION, ANIMATION_VARIANTS } from '@/constants';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export default function DashboardPage() {
  const recentTasks = mockTasks.slice(0, 4);

  return (
    <MainLayout title="Dashboard" showSearch={true}>
      <div className="space-y-8">
        {/* Greeting */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={ANIMATION_VARIANTS.fadeInUp}
          transition={{ duration: ANIMATION_DURATION.NORMAL }}
        >
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                👋 Welcome back, {mockCurrentUser.name}!
              </h1>
              <p className="text-lg text-gray-600">
                Here's what's happening in your office today.
              </p>
            </div>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockKPIs.map((kpi, index) => (
            <KPICard key={kpi.id} card={kpi} index={index} />
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tasks Chart */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={ANIMATION_VARIANTS.fadeInUp}
            transition={{ duration: ANIMATION_DURATION.NORMAL }}
            className="lg:col-span-2"
          >
            <Card>
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Weekly Task Progress
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="name" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar
                    dataKey="completed"
                    fill="#10B981"
                    radius={[8, 8, 0, 0]}
                  />
                  <Bar
                    dataKey="inProgress"
                    fill="#3B82F6"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          {/* Department Distribution */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={ANIMATION_VARIANTS.fadeInUp}
            transition={{ delay: 0.1, duration: ANIMATION_DURATION.NORMAL }}
          >
            <Card>
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Team Distribution
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Engineering', value: 32 },
                      { name: 'Design', value: 8 },
                      { name: 'Marketing', value: 12 },
                      { name: 'Sales', value: 18 },
                      { name: 'HR', value: 4 },
                    ]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {[
                      { name: 'Engineering', value: 32 },
                      { name: 'Design', value: 8 },
                      { name: 'Marketing', value: 12 },
                      { name: 'Sales', value: 18 },
                      { name: 'HR', value: 4 },
                    ].map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>
        </div>

        {/* Activity Feed & Recent Tasks */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ActivityFeedComponent activities={mockActivityFeed} />

          {/* Recent Tasks */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={ANIMATION_VARIANTS.fadeInUp}
            transition={{ duration: ANIMATION_DURATION.NORMAL }}
          >
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">
                  Recent Tasks
                </h2>
                <motion.a
                  href="/tasks"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  whileHover={{ x: 4 }}
                >
                  View All →
                </motion.a>
              </div>

              <div className="space-y-3">
                {recentTasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.05,
                      duration: ANIMATION_DURATION.NORMAL,
                    }}
                    whileHover={{ x: 4 }}
                  >
                    <div className="mt-1">
                      {task.status === 'done' ? (
                        <Icons.CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <Icons.Circle className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {task.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        {task.assignee.name}
                      </p>
                    </div>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full whitespace-nowrap ${
                        task.priority === 'urgent'
                          ? 'bg-red-100 text-red-700'
                          : task.priority === 'high'
                            ? 'bg-orange-100 text-orange-700'
                            : task.priority === 'medium'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {task.priority}
                    </span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  );
}
