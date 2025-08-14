import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateTaskSchema, CreateTaskRequest, TaskStatus } from '../types/task';
import { useCreateTask } from '../hooks/useTasks';
import { cn } from '../utils/cn';
import { Plus, Loader2 } from 'lucide-react';

export const TaskForm: React.FC = () => {
  const createTask = useCreateTask();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<CreateTaskRequest>({
    resolver: zodResolver(CreateTaskSchema),
    defaultValues: {
      title: '',
      description: '',
      status: TaskStatus.PENDING
    }
  });

  const onSubmit = async (data: CreateTaskRequest) => {
    try {
      await createTask.mutateAsync(data);
      reset();
    } catch (error) {
      console.error('Erreur lors de la création de la tâche:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Ajouter une nouvelle tâche
      </h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Titre *
          </label>
          <input
            {...register('title')}
            type="text"
            id="title"
            className={cn(
              "w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
              errors.title ? "border-red-500" : "border-gray-300"
            )}
            placeholder="Entrez le titre de la tâche"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description *
          </label>
          <textarea
            {...register('description')}
            id="description"
            rows={3}
            className={cn(
              "w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none",
              errors.description ? "border-red-500" : "border-gray-300"
            )}
            placeholder="Décrivez la tâche..."
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
            Statut
          </label>
          <select
            {...register('status')}
            id="status"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value={TaskStatus.PENDING}>En cours</option>
            <option value={TaskStatus.DONE}>Terminée</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || createTask.isPending}
          className={cn(
            "w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200",
            (isSubmitting || createTask.isPending) && "opacity-50 cursor-not-allowed"
          )}
        >
          {(isSubmitting || createTask.isPending) ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Création en cours...
            </>
          ) : (
            <>
              <Plus size={18} />
              Créer la tâche
            </>
          )}
        </button>
      </form>

      {createTask.isError && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-600">
            Erreur lors de la création de la tâche. Veuillez réessayer.
          </p>
        </div>
      )}
    </div>
  );
}; 