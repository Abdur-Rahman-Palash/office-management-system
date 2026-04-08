export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  status: 'online' | 'offline' | 'busy';
  department: string;
  role: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  role?: string;
  avatar?: string;
  joinDate: string;
  status: 'active' | 'inactive' | 'on-leave';
  isManager: boolean;
  skills: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignee: Employee;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  progressPercent: number;
  subtasks?: Subtask[];
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Document {
  id: string;
  name: string;
  type: 'file' | 'folder';
  mimeType?: string;
  size?: number;
  createdAt: string;
  updatedAt: string;
  createdBy: Employee;
  tags: string[];
  icon?: string;
}

export interface Message {
  id: string;
  sender: Employee;
  content: string;
  timestamp: string;
  isRead: boolean;
  attachments?: DocumentFile[];
}

export interface DocumentFile {
  id: string;
  name: string;
  size: number;
  type: string;
}

export interface ActivityFeed {
  id: string;
  user: Employee;
  action: string;
  target: string;
  timestamp: string;
  icon: string;
}

export interface KPICard {
  id: string;
  title: string;
  value: string | number;
  change: number;
  isPositive: boolean;
  icon: string;
  color: string;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: any;
}

export interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: number;
  subItems?: SidebarItem[];
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  chat: boolean;
  updates: boolean;
}

export interface UserRole {
  id: string;
  name: string;
  permissions: string[];
  color: string;
}
