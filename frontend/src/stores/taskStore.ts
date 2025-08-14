import { create } from 'zustand';
import { Task, TaskStatus } from '../types/task';

interface TaskStore {
  // État
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  filter: 'all' | 'pending' | 'done';

  // Actions
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setFilter: (filter: 'all' | 'pending' | 'done') => void;
  
  // Getters
  getFilteredTasks: () => Task[];
  getTaskById: (id: string) => Task | undefined;
  getTasksCount: () => { total: number; pending: number; done: number };
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  // État initial
  tasks: [],
  isLoading: false,
  error: null,
  filter: 'all',

  // Actions
  setTasks: (tasks) => set({ tasks }),
  
  addTask: (task) => set((state) => ({ 
    tasks: [...state.tasks, task] 
  })),
  
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map(task => 
      task.id === id ? { ...task, ...updates } : task
    )
  })),
  
  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter(task => task.id !== id)
  })),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),
  
  setFilter: (filter) => set({ filter }),

  // Getters
  getFilteredTasks: () => {
    const { tasks, filter } = get();
    switch (filter) {
      case 'pending':
        return tasks.filter(task => task.status === TaskStatus.PENDING);
      case 'done':
        return tasks.filter(task => task.status === TaskStatus.DONE);
      default:
        return tasks;
    }
  },

  getTaskById: (id) => {
    const { tasks } = get();
    return tasks.find(task => task.id === id);
  },

  getTasksCount: () => {
    const { tasks } = get();
    return {
      total: tasks.length,
      pending: tasks.filter(task => task.status === TaskStatus.PENDING).length,
      done: tasks.filter(task => task.status === TaskStatus.DONE).length
    };
  }
})); 