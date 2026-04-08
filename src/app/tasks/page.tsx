'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, Badge } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { mockTasks } from '@/lib/mock-data';
import { TASK_STATUSES, PRIORITY_COLORS, ANIMATION_DURATION } from '@/constants';
import { Task } from '@/types';
import { formatDate, getDaysUntil } from '@/utils';

type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);

  const groupedTasks = {
    todo: tasks.filter((t) => t.status === 'todo'),
    'in-progress': tasks.filter((t) => t.status === 'in-progress'),
    review: tasks.filter((t) => t.status === 'review'),
    done: tasks.filter((t) => t.status === 'done'),
  };

  const statusColors = {
    todo: 'bg-gray-100 text-gray-700',
    'in-progress': 'bg-blue-100 text-blue-700',
    review: 'bg-amber-100 text-amber-700',
    done: 'bg-green-100 text-green-700',
  };

  const handleDragStart = (task: Task) => {
    setDraggedTask(task);
  };

  const handleDrop = (status: TaskStatus) => {
    if (!draggedTask) return;

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === draggedTask.id ? { ...task, status } : task
      )
    );

    setDraggedTask(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const columns: { status: TaskStatus; title: string; icon: string }[] = [
    { status: 'todo', title: 'To Do', icon: 'ListTodo' },
    { status: 'in-progress', title: 'In Progress', icon: 'Zap' },
    { status: 'review', title: 'Review', icon: 'CheckSquare' },
    { status: 'done', title: 'Done', icon: 'CheckCircle' },
  ];

  return (
    <MainLayout title="Tasks & Projects" showSearch={true}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ANIMATION_DURATION.NORMAL }}
        >
          <div>
            <p className="text-gray-600">
              Managing {tasks.length} tasks across {columns.length} columns
            </p>
          </div>
          <Button variant="primary" className="flex items-center gap-2">
            <Icons.Plus className="w-4 h-4" />
            New Task
          </Button>
        </motion.div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pb-6">
          {columns.map((column, colIndex) => {
            const Icon =
              Icons[column.icon as keyof typeof Icons] as any || Icons.Grip;
            const columnTasks =
              groupedTasks[column.status as keyof typeof groupedTasks];

            return (
              <motion.div
                key={column.status}
                className="flex flex-col min-w-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: colIndex * 0.1,
                  duration: ANIMATION_DURATION.NORMAL,
                }}
              >
                {/* Column Header */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-5 h-5 text-gray-600" />
                    <h2 className="font-semibold text-gray-900">
                      {column.title}
                    </h2>
                    <span className="ml-auto bg-gray-200 text-gray-700 text-xs font-bold px-2 py-1 rounded-full">
                      {columnTasks.length}
                    </span>
                  </div>
                </div>

                {/* Drop Zone */}
                <motion.div
                  className="flex-1 bg-gray-50 rounded-lg p-4 border-2 border-dashed border-gray-300 transition-all"
                  onDragOver={handleDragOver}
                  onDrop={() => handleDrop(column.status)}
                  animate={{
                    borderColor:
                      draggedTask && draggedTask.status !== column.status
                        ? '#3B82F6'
                        : '#D1D5DB',
                    backgroundColor:
                      draggedTask && draggedTask.status !== column.status
                        ? '#EFF6FF'
                        : '#F9FAFB',
                  }}
                  transition={{ duration: ANIMATION_DURATION.FAST }}
                >
                  <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                      {columnTasks.map((task, taskIndex) => (
                        <motion.div
                          key={task.id}
                          draggable
                          onDragStart={() => handleDragStart(task)}
                          className="cursor-grab active:cursor-grabbing"
                          layout
                          initial={{ opacity: 0, y: 20, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -20, scale: 0.9 }}
                          transition={{
                            type: 'spring',
                            damping: 20,
                            stiffness: 300,
                          }}
                        >
                          <motion.div
                            className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-lg transition-all"
                            whileHover={{ y: -2 }}
                            whileDrag={{ scale: 1.05, opacity: 0.8 }}
                          >
                            <div className="flex items-start gap-2 mb-2">
                              <Icons.GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                              <div className="flex-1 min-w-0">
                                <h3 className="font-medium text-gray-900 text-sm truncate">
                                  {task.title}
                                </h3>
                              </div>
                            </div>

                            {task.description && (
                              <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                                {task.description}
                              </p>
                            )}

                            {/* Progress Bar */}
                            <div className="mb-3">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-medium text-gray-600">
                                  Progress
                                </span>
                                <span className="text-xs text-gray-500">
                                  {task.progressPercent}%
                                </span>
                              </div>
                              <motion.div
                                className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden"
                                initial={{ width: 0 }}
                                animate={{ width: '100%' }}
                              >
                                <motion.div
                                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${task.progressPercent}%` }}
                                  transition={{ duration: 0.5 }}
                                />
                              </motion.div>
                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                <Badge
                                  variant="primary"
                                  size="sm"
                                  className={PRIORITY_COLORS[task.priority]}
                                >
                                  {task.priority}
                                </Badge>
                              </div>
                              <motion.div
                                whileHover={{ scale: 1.2 }}
                                className="text-xs"
                              >
                                <Avatar
                                  src={task.assignee.avatar}
                                  alt={task.assignee.name}
                                  size="xs"
                                />
                              </motion.div>
                            </div>
                          </motion.div>
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    {columnTasks.length === 0 && (
                      <motion.div
                        className="flex items-center justify-center h-20 text-gray-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                      >
                        <Icons.Inbox className="w-8 h-8" />
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
}
