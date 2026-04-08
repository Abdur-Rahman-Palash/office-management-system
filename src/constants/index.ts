import { SidebarItem } from '@/types';

export const SIDEBAR_ITEMS: SidebarItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    href: '/dashboard',
  },
  {
    id: 'employees',
    label: 'Employees',
    icon: 'Users',
    href: '/employees',
    badge: 3,
  },
  {
    id: 'tasks',
    label: 'Tasks',
    icon: 'CheckSquare2',
    href: '/tasks',
    badge: 12,
  },
  {
    id: 'documents',
    label: 'Documents',
    icon: 'FileText',
    href: '/documents',
  },
  {
    id: 'messages',
    label: 'Messages',
    icon: 'MessageSquare',
    href: '/messages',
    badge: 5,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'Settings',
    href: '/settings',
  },
];

export const TASK_STATUSES = {
  TODO: 'todo',
  IN_PROGRESS: 'in-progress',
  REVIEW: 'review',
  DONE: 'done',
} as const;

export const TASK_PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
} as const;

export const PRIORITY_COLORS = {
  low: 'bg-blue-100 text-blue-800 border-blue-300',
  medium: 'bg-amber-100 text-amber-800 border-amber-300',
  high: 'bg-orange-100 text-orange-800 border-orange-300',
  urgent: 'bg-red-100 text-red-800 border-red-300',
};

export const STATUS_COLORS = {
  active: 'bg-green-100 text-green-800 border-green-300',
  inactive: 'bg-gray-100 text-gray-800 border-gray-300',
  'on-leave': 'bg-amber-100 text-amber-800 border-amber-300',
  online: 'bg-green-500',
  offline: 'bg-gray-400',
  busy: 'bg-red-500',
};

export const ANIMATION_DURATION = {
  FAST: 0.2,
  NORMAL: 0.3,
  SLOW: 0.5,
};

export const ANIMATION_VARIANTS = {
  fadeInUp: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
  fadeInDown: {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  },
  fadeInLeft: {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  },
  fadeInRight: {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  },
};

export const EMPTY_STATES = {
  TASKS: {
    title: 'No tasks yet',
    description: 'Create your first task to get started',
  },
  EMPLOYEES: {
    title: 'No employees found',
    description: 'Start building your team',
  },
  MESSAGES: {
    title: 'No conversations',
    description: 'Start a conversation to get going',
  },
  DOCUMENTS: {
    title: 'No documents',
    description: 'Upload your first document',
  },
};
