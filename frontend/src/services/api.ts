import axios from 'axios';
import { Task, CreateTaskRequest, UpdateTaskRequest, ApiResponse } from '../types/task';

const API_BASE_URL = 'http://localhost:3001/api';

// Configuration Axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Service pour les tâches
export const taskApi = {
  // Récupérer toutes les tâches
  async getTasks(): Promise<Task[]> {
    const response = await api.get<ApiResponse<Task[]>>('/tasks');
    return response.data.data || [];
  },

  // Créer une nouvelle tâche
  async createTask(taskData: CreateTaskRequest): Promise<Task> {
    const response = await api.post<ApiResponse<Task>>('/tasks', taskData);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Erreur lors de la création de la tâche');
    }
    return response.data.data;
  },

  // Mettre à jour le statut d'une tâche
  async updateTaskStatus(id: string, status: UpdateTaskRequest): Promise<Task> {
    const response = await api.patch<ApiResponse<Task>>(`/tasks/${id}`, status);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Erreur lors de la mise à jour de la tâche');
    }
    return response.data.data;
  },

  // Supprimer une tâche
  async deleteTask(id: string): Promise<void> {
    const response = await api.delete<ApiResponse<void>>(`/tasks/${id}`);
    if (!response.data.success) {
      throw new Error(response.data.error || 'Erreur lors de la suppression de la tâche');
    }
  },
};

export default api; 