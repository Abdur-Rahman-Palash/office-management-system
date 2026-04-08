import { create } from 'zustand';
import { Employee, Task, Document, Message } from '@/types';
import { employeesApi, tasksApi, documentsApi, messagesApi } from '@/lib/api';

interface CRUDStore {
  // Employees
  employees: Employee[];
  loadingEmployees: boolean;
  fetchEmployees: () => Promise<void>;
  createEmployee: (employee: Omit<Employee, 'id'>) => Promise<void>;
  updateEmployee: (id: string, updates: Partial<Employee>) => Promise<void>;
  deleteEmployee: (id: string) => Promise<void>;

  // Tasks
  tasks: Task[];
  loadingTasks: boolean;
  fetchTasks: () => Promise<void>;
  createTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;

  // Documents
  documents: Document[];
  loadingDocuments: boolean;
  fetchDocuments: () => Promise<void>;
  createDocument: (document: Omit<Document, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateDocument: (id: string, updates: Partial<Document>) => Promise<void>;
  deleteDocument: (id: string) => Promise<void>;

  // Messages
  messages: Message[];
  loadingMessages: boolean;
  fetchMessages: () => Promise<void>;
  createMessage: (message: Omit<Message, 'id' | 'timestamp'>) => Promise<void>;
  markMessageAsRead: (id: string) => Promise<void>;
}

export const useCRUDStore = create<CRUDStore>((set, get) => ({
  // Employees state
  employees: [],
  loadingEmployees: false,

  fetchEmployees: async () => {
    set({ loadingEmployees: true });
    try {
      const employees = await employeesApi.getAll();
      set({ employees, loadingEmployees: false });
    } catch (error) {
      console.error('Failed to fetch employees:', error);
      set({ loadingEmployees: false });
    }
  },

  createEmployee: async (employee) => {
    try {
      const newEmployee = await employeesApi.create(employee);
      set(state => ({
        employees: [...state.employees, newEmployee]
      }));
    } catch (error) {
      console.error('Failed to create employee:', error);
      throw error;
    }
  },

  updateEmployee: async (id, updates) => {
    try {
      const updatedEmployee = await employeesApi.update(id, updates);
      set(state => ({
        employees: state.employees.map(emp => 
          emp.id === id ? updatedEmployee : emp
        )
      }));
    } catch (error) {
      console.error('Failed to update employee:', error);
      throw error;
    }
  },

  deleteEmployee: async (id) => {
    try {
      await employeesApi.delete(id);
      set(state => ({
        employees: state.employees.filter(emp => emp.id !== id)
      }));
    } catch (error) {
      console.error('Failed to delete employee:', error);
      throw error;
    }
  },

  // Tasks state
  tasks: [],
  loadingTasks: false,

  fetchTasks: async () => {
    set({ loadingTasks: true });
    try {
      const tasks = await tasksApi.getAll();
      set({ tasks, loadingTasks: false });
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
      set({ loadingTasks: false });
    }
  },

  createTask: async (task) => {
    try {
      const newTask = await tasksApi.create(task);
      set(state => ({
        tasks: [...state.tasks, newTask]
      }));
    } catch (error) {
      console.error('Failed to create task:', error);
      throw error;
    }
  },

  updateTask: async (id, updates) => {
    try {
      const updatedTask = await tasksApi.update(id, updates);
      set(state => ({
        tasks: state.tasks.map(task => 
          task.id === id ? updatedTask : task
        )
      }));
    } catch (error) {
      console.error('Failed to update task:', error);
      throw error;
    }
  },

  deleteTask: async (id) => {
    try {
      await tasksApi.delete(id);
      set(state => ({
        tasks: state.tasks.filter(task => task.id !== id)
      }));
    } catch (error) {
      console.error('Failed to delete task:', error);
      throw error;
    }
  },

  // Documents state
  documents: [],
  loadingDocuments: false,

  fetchDocuments: async () => {
    set({ loadingDocuments: true });
    try {
      const documents = await documentsApi.getAll();
      set({ documents, loadingDocuments: false });
    } catch (error) {
      console.error('Failed to fetch documents:', error);
      set({ loadingDocuments: false });
    }
  },

  createDocument: async (document) => {
    try {
      const newDocument = await documentsApi.create(document);
      set(state => ({
        documents: [...state.documents, newDocument]
      }));
    } catch (error) {
      console.error('Failed to create document:', error);
      throw error;
    }
  },

  updateDocument: async (id, updates) => {
    try {
      const updatedDocument = await documentsApi.update(id, updates);
      set(state => ({
        documents: state.documents.map(doc => 
          doc.id === id ? updatedDocument : doc
        )
      }));
    } catch (error) {
      console.error('Failed to update document:', error);
      throw error;
    }
  },

  deleteDocument: async (id) => {
    try {
      await documentsApi.delete(id);
      set(state => ({
        documents: state.documents.filter(doc => doc.id !== id)
      }));
    } catch (error) {
      console.error('Failed to delete document:', error);
      throw error;
    }
  },

  // Messages state
  messages: [],
  loadingMessages: false,

  fetchMessages: async () => {
    set({ loadingMessages: true });
    try {
      const messages = await messagesApi.getAll();
      set({ messages, loadingMessages: false });
    } catch (error) {
      console.error('Failed to fetch messages:', error);
      set({ loadingMessages: false });
    }
  },

  createMessage: async (message) => {
    try {
      const newMessage = await messagesApi.create(message);
      set(state => ({
        messages: [...state.messages, newMessage]
      }));
    } catch (error) {
      console.error('Failed to create message:', error);
      throw error;
    }
  },

  markMessageAsRead: async (id) => {
    try {
      const updatedMessage = await messagesApi.markAsRead(id);
      set(state => ({
        messages: state.messages.map(msg => 
          msg.id === id ? updatedMessage : msg
        )
      }));
    } catch (error) {
      console.error('Failed to mark message as read:', error);
      throw error;
    }
  },
}));
