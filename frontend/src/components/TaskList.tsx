import React from 'react';
import { Task, TaskStatus } from '../types/task';
import { useTasks } from '../hooks/useTasks';
import { TaskCard } from './TaskCard';
import { cn } from '../utils/cn';
import { ListTodo, Loader2, AlertCircle, Filter } from 'lucide-react';

interface TaskListProps {
  filter?: 'all' | 'pending' | 'done';
}

export const TaskList: React.FC<TaskListProps> = ({ filter = 'all' }) => {
  const { data: tasks = [], isLoading, error, refetch } = useTasks();

  const filteredTasks = React.useMemo(() => {
    switch (filter) {
      case 'pending':
        return tasks.filter(task => task.status === TaskStatus.PENDING);
      case 'done':
        return tasks.filter(task => task.status === TaskStatus.DONE);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const getFilterLabel = () => {
    switch (filter) {
      case 'pending':
        return 'En cours';
      case 'done':
        return 'Terminées';
      default:
        return 'Toutes';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex items-center gap-3 text-gray-600">
          <Loader2 size={24} className="animate-spin" />
          <span>Chargement des tâches...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center gap-3 text-red-600 mb-4">
          <AlertCircle size={24} />
          <h3 className="text-lg font-semibold">Erreur de chargement</h3>
        </div>
        <p className="text-red-700 mb-4">
          Impossible de charger les tâches. Veuillez vérifier votre connexion.
        </p>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-200"
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête avec statistiques */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Filter size={20} className="text-gray-500" />
            <h2 className="text-lg font-semibold text-gray-800">
              Tâches {getFilterLabel()}
            </h2>
          </div>
          <div className="text-sm text-gray-500">
            {filteredTasks.length} tâche{filteredTasks.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {tasks.filter(t => t.status === TaskStatus.PENDING).length}
            </div>
            <div className="text-gray-500">En cours</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {tasks.filter(t => t.status === TaskStatus.DONE).length}
            </div>
            <div className="text-gray-500">Terminées</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-600">
              {tasks.length}
            </div>
            <div className="text-gray-500">Total</div>
          </div>
        </div>
      </div>

      {/* Liste des tâches */}
      {filteredTasks.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <ListTodo size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-600 mb-2">
            Aucune tâche {filter !== 'all' ? getFilterLabel().toLowerCase() : ''}
          </h3>
          <p className="text-gray-500">
            {filter === 'all' 
              ? "Commencez par créer votre première tâche !"
              : `Aucune tâche ${filter === 'pending' ? 'en cours' : 'terminée'} pour le moment.`
            }
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}; 