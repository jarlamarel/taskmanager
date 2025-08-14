import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { cn } from './utils/cn';
import { CheckSquare, ListTodo } from 'lucide-react';

// Configuration du client React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'done'>('all');

  const filters = [
    { key: 'all' as const, label: 'Toutes', icon: ListTodo },
    { key: 'pending' as const, label: 'En cours', icon: ListTodo },
    { key: 'done' as const, label: 'Terminées', icon: CheckSquare },
  ];

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <CheckSquare size={20} className="text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">
                  Gestionnaire de Tâches
                </h1>
              </div>
              <div className="text-sm text-gray-500">
                Application de gestion d'équipe
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar avec formulaire */}
            <div className="lg:col-span-1">
              <TaskForm />
            </div>

            {/* Contenu principal */}
            <div className="lg:col-span-2">
              {/* Filtres */}
              <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
                <div className="flex flex-wrap gap-2">
                  {filters.map(({ key, label, icon: Icon }) => (
                    <button
                      key={key}
                      onClick={() => setActiveFilter(key)}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200",
                        activeFilter === key
                          ? "bg-blue-100 text-blue-700 border border-blue-200"
                          : "text-gray-600 hover:text-gray-800 hover:bg-gray-100"
                      )}
                    >
                      <Icon size={16} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Liste des tâches */}
              <TaskList filter={activeFilter} />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center text-sm text-gray-500">
              <p>
                Application de gestion de tâches - Développée avec React, TypeScript et Fastify
              </p>
              <p className="mt-1">
                Test technique - {new Date().getFullYear()}
              </p>
            </div>
          </div>
        </footer>
      </div>
    </QueryClientProvider>
  );
}

export default App; 