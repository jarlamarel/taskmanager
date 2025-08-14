import React from 'react';
import { Task, TaskStatus } from '../types/task';
import { useUpdateTaskStatus, useDeleteTask } from '../hooks/useTasks';
import { cn } from '../utils/cn';
import { CheckCircle, Circle, Trash2, Clock } from 'lucide-react';

interface TaskCardProps {
  task: Task;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const updateTaskStatus = useUpdateTaskStatus();
  const deleteTask = useDeleteTask();

  const handleStatusToggle = () => {
    const newStatus = task.status === TaskStatus.PENDING ? TaskStatus.DONE : TaskStatus.PENDING;
    updateTaskStatus.mutate({ id: task.id, status: newStatus });
  };

  const handleDelete = () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      deleteTask.mutate(task.id);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={cn(
      "bg-white rounded-lg shadow-md p-6 border-l-4 transition-all duration-200 hover:shadow-lg",
      task.status === TaskStatus.DONE 
        ? "border-green-500 bg-green-50" 
        : "border-blue-500 bg-blue-50"
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 flex-1">
          <button
            onClick={handleStatusToggle}
            disabled={updateTaskStatus.isPending}
            className={cn(
              "p-1 rounded-full transition-colors duration-200",
              task.status === TaskStatus.DONE
                ? "text-green-600 hover:text-green-700"
                : "text-blue-600 hover:text-blue-700"
            )}
          >
            {task.status === TaskStatus.DONE ? (
              <CheckCircle size={24} className="fill-current" />
            ) : (
              <Circle size={24} />
            )}
          </button>
          
          <div className="flex-1">
            <h3 className={cn(
              "text-lg font-semibold mb-1",
              task.status === TaskStatus.DONE && "line-through text-gray-600"
            )}>
              {task.title}
            </h3>
            <p className={cn(
              "text-gray-600 text-sm",
              task.status === TaskStatus.DONE && "line-through"
            )}>
              {task.description}
            </p>
          </div>
        </div>

        <button
          onClick={handleDelete}
          disabled={deleteTask.isPending}
          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-full transition-colors duration-200"
          title="Supprimer la tâche"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <Clock size={14} />
          <span>Créée le {formatDate(task.createdAt)}</span>
        </div>
        
        <div className={cn(
          "px-2 py-1 rounded-full text-xs font-medium",
          task.status === TaskStatus.DONE
            ? "bg-green-100 text-green-800"
            : "bg-blue-100 text-blue-800"
        )}>
          {task.status === TaskStatus.DONE ? 'Terminée' : 'En cours'}
        </div>
      </div>

      {(updateTaskStatus.isPending || deleteTask.isPending) && (
        <div className="mt-3 text-sm text-gray-500">
          {updateTaskStatus.isPending && "Mise à jour..."}
          {deleteTask.isPending && "Suppression..."}
        </div>
      )}
    </div>
  );
}; 