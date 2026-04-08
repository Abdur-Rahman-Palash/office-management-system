import axios from 'axios';
import { Employee, Task, Document, Message } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Mock storage for development (replace with real API calls)
const getStorage = () => {
  if (typeof window === 'undefined') {
    // Server-side - return empty arrays
    return {
      employees: [],
      tasks: [],
      documents: [],
      messages: [],
    };
  }
  
  // Client-side - use localStorage
  return {
    employees: JSON.parse(localStorage.getItem('employees') || '[]'),
    tasks: JSON.parse(localStorage.getItem('tasks') || '[]'),
    documents: JSON.parse(localStorage.getItem('documents') || '[]'),
    messages: JSON.parse(localStorage.getItem('messages') || '[]'),
  };
};

const mockStorage = getStorage();

// Helper to save to localStorage
const saveToStorage = (key: string, data: any) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(data));
  }
  mockStorage[key as keyof typeof mockStorage] = data;
};

// Initialize with mock data if empty (client-side only)
if (typeof window !== 'undefined' && mockStorage.employees.length === 0) {
  const { mockEmployees, mockTasks, mockDocuments, mockMessages } = require('./mock-data');
  mockStorage.employees = mockEmployees;
  mockStorage.tasks = mockTasks;
  mockStorage.documents = mockDocuments;
  mockStorage.messages = mockMessages;
  
  saveToStorage('employees', mockEmployees);
  saveToStorage('tasks', mockTasks);
  saveToStorage('documents', mockDocuments);
  saveToStorage('messages', mockMessages);
}

// Employees API
export const employeesApi = {
  getAll: async (): Promise<Employee[]> => {
    // In production: return api.get('/employees').then(res => res.data);
    return Promise.resolve(mockStorage.employees);
  },

  getById: async (id: string): Promise<Employee> => {
    // In production: return api.get(`/employees/${id}`).then(res => res.data);
    const employee = mockStorage.employees.find((emp: Employee) => emp.id === id);
    if (!employee) throw new Error('Employee not found');
    return Promise.resolve(employee);
  },

  create: async (employee: Omit<Employee, 'id'>): Promise<Employee> => {
    // In production: return api.post('/employees', employee).then(res => res.data);
    const newEmployee = { ...employee, id: Date.now().toString() };
    mockStorage.employees.push(newEmployee);
    saveToStorage('employees', mockStorage.employees);
    return Promise.resolve(newEmployee);
  },

  update: async (id: string, updates: Partial<Employee>): Promise<Employee> => {
    // In production: return api.put(`/employees/${id}`, updates).then(res => res.data);
    const index = mockStorage.employees.findIndex((emp: Employee) => emp.id === id);
    if (index === -1) throw new Error('Employee not found');
    
    mockStorage.employees[index] = { ...mockStorage.employees[index], ...updates };
    saveToStorage('employees', mockStorage.employees);
    return Promise.resolve(mockStorage.employees[index]);
  },

  delete: async (id: string): Promise<void> => {
    // In production: return api.delete(`/employees/${id}`);
    const index = mockStorage.employees.findIndex((emp: Employee) => emp.id === id);
    if (index === -1) throw new Error('Employee not found');
    
    mockStorage.employees.splice(index, 1);
    saveToStorage('employees', mockStorage.employees);
    return Promise.resolve();
  },
};

// Tasks API
export const tasksApi = {
  getAll: async (): Promise<Task[]> => {
    return Promise.resolve(mockStorage.tasks);
  },

  getById: async (id: string): Promise<Task> => {
    const task = mockStorage.tasks.find((t: Task) => t.id === id);
    if (!task) throw new Error('Task not found');
    return Promise.resolve(task);
  },

  create: async (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> => {
    const newTask = { 
      ...task, 
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };
    mockStorage.tasks.push(newTask);
    saveToStorage('tasks', mockStorage.tasks);
    return Promise.resolve(newTask);
  },

  update: async (id: string, updates: Partial<Task>): Promise<Task> => {
    const index = mockStorage.tasks.findIndex((t: Task) => t.id === id);
    if (index === -1) throw new Error('Task not found');
    
    mockStorage.tasks[index] = { 
      ...mockStorage.tasks[index], 
      ...updates,
      updatedAt: new Date().toISOString().split('T')[0]
    };
    saveToStorage('tasks', mockStorage.tasks);
    return Promise.resolve(mockStorage.tasks[index]);
  },

  delete: async (id: string): Promise<void> => {
    const index = mockStorage.tasks.findIndex((t: Task) => t.id === id);
    if (index === -1) throw new Error('Task not found');
    
    mockStorage.tasks.splice(index, 1);
    saveToStorage('tasks', mockStorage.tasks);
    return Promise.resolve();
  },
};

// Documents API
export const documentsApi = {
  getAll: async (): Promise<Document[]> => {
    return Promise.resolve(mockStorage.documents);
  },

  getById: async (id: string): Promise<Document> => {
    const document = mockStorage.documents.find((d: Document) => d.id === id);
    if (!document) throw new Error('Document not found');
    return Promise.resolve(document);
  },

  create: async (document: Omit<Document, 'id' | 'createdAt' | 'updatedAt'>): Promise<Document> => {
    const newDocument = { 
      ...document, 
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };
    mockStorage.documents.push(newDocument);
    saveToStorage('documents', mockStorage.documents);
    return Promise.resolve(newDocument);
  },

  update: async (id: string, updates: Partial<Document>): Promise<Document> => {
    const index = mockStorage.documents.findIndex((d: Document) => d.id === id);
    if (index === -1) throw new Error('Document not found');
    
    mockStorage.documents[index] = { 
      ...mockStorage.documents[index], 
      ...updates,
      updatedAt: new Date().toISOString().split('T')[0]
    };
    saveToStorage('documents', mockStorage.documents);
    return Promise.resolve(mockStorage.documents[index]);
  },

  delete: async (id: string): Promise<void> => {
    const index = mockStorage.documents.findIndex((d: Document) => d.id === id);
    if (index === -1) throw new Error('Document not found');
    
    mockStorage.documents.splice(index, 1);
    saveToStorage('documents', mockStorage.documents);
    return Promise.resolve();
  },
};

// Messages API
export const messagesApi = {
  getAll: async (): Promise<Message[]> => {
    return Promise.resolve(mockStorage.messages);
  },

  create: async (message: Omit<Message, 'id' | 'timestamp'>): Promise<Message> => {
    const newMessage = { 
      ...message, 
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    mockStorage.messages.push(newMessage);
    saveToStorage('messages', mockStorage.messages);
    return Promise.resolve(newMessage);
  },

  markAsRead: async (id: string): Promise<Message> => {
    const index = mockStorage.messages.findIndex((m: Message) => m.id === id);
    if (index === -1) throw new Error('Message not found');
    
    mockStorage.messages[index].isRead = true;
    saveToStorage('messages', mockStorage.messages);
    return Promise.resolve(mockStorage.messages[index]);
  },
};
