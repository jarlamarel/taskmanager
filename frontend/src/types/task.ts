import { z } from 'zod';

// Enum pour le statut des tâches
export enum TaskStatus {
  PENDING = 'pending',
  DONE = 'done'
}

// Schéma Zod pour la création d'une tâche
export const CreateTaskSchema = z.object({
  title: z.string().min(1, 'Le titre est requis').max(100, 'Le titre ne peut pas dépasser 100 caractères'),
  description: z.string().min(1, 'La description est requise').max(500, 'La description ne peut pas dépasser 500 caractères'),
  status: z.nativeEnum(TaskStatus).default(TaskStatus.PENDING)
});

// Schéma Zod pour la mise à jour d'une tâche
export const UpdateTaskSchema = z.object({
  status: z.nativeEnum(TaskStatus)
});

// Type pour une tâche complète
export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

// Types dérivés des schémas Zod
export type CreateTaskRequest = z.infer<typeof CreateTaskSchema>;
export type UpdateTaskRequest = z.infer<typeof UpdateTaskSchema>;

// Types pour les réponses API
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
} 