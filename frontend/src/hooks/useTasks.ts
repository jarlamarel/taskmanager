import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { taskApi } from '../services/api';
import { CreateTaskRequest, UpdateTaskRequest, TaskStatus } from '../types/task';

// Clés de requête
export const taskKeys = {
  all: ['tasks'] as const,
  lists: () => [...taskKeys.all, 'list'] as const,
  list: (filters: string) => [...taskKeys.lists(), { filters }] as const,
  details: () => [...taskKeys.all, 'detail'] as const,
  detail: (id: string) => [...taskKeys.details(), id] as const,
};

// Hook pour récupérer toutes les tâches
export const useTasks = () => {
  return useQuery({
    queryKey: taskKeys.lists(),
    queryFn: taskApi.getTasks,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Hook pour créer une tâche
export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskApi.createTask,
    onSuccess: () => {
      // Invalider et refetch la liste des tâches
      queryClient.invalidateQueries({ queryKey: taskKeys.lists() });
    },
  });
};

// Hook pour mettre à jour le statut d'une tâche
export const useUpdateTaskStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: TaskStatus }) =>
      taskApi.updateTaskStatus(id, { status }),
    onSuccess: (updatedTask) => {
      // Mettre à jour le cache avec la nouvelle tâche
      queryClient.setQueryData(taskKeys.detail(updatedTask.id), updatedTask);
      // Invalider la liste des tâches
      queryClient.invalidateQueries({ queryKey: taskKeys.lists() });
    },
  });
};

// Hook pour supprimer une tâche
export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskApi.deleteTask,
    onSuccess: (_, deletedId) => {
      // Supprimer la tâche du cache
      queryClient.removeQueries({ queryKey: taskKeys.detail(deletedId) });
      // Invalider la liste des tâches
      queryClient.invalidateQueries({ queryKey: taskKeys.lists() });
    },
  });
}; 