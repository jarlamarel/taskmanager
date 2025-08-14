import { Task, TaskStatus, CreateTaskRequest, UpdateTaskRequest } from '../types/task';

export class TaskService {
  private tasks: Task[] = [];
  private nextId = 1;

  // Récupérer toutes les tâches
  getAllTasks(): Task[] {
    return [...this.tasks];
  }

  // Récupérer une tâche par ID
  getTaskById(id: string): Task | null {
    return this.tasks.find(task => task.id === id) || null;
  }

  // Créer une nouvelle tâche
  createTask(taskData: CreateTaskRequest): Task {
    const now = new Date();
    const newTask: Task = {
      id: this.nextId.toString(),
      title: taskData.title,
      description: taskData.description,
      status: taskData.status ?? TaskStatus.PENDING,
      createdAt: now,
      updatedAt: now
    };

    this.tasks.push(newTask);
    this.nextId++;
    return newTask;
  }

  // Mettre à jour une tâche
  updateTask(id: string, updateData: UpdateTaskRequest): Task | null {
    const taskIndex = this.tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
      return null;
    }

    const updatedTask: Task = {
      ...this.tasks[taskIndex],
      ...updateData,
      updatedAt: new Date()
    };

    this.tasks[taskIndex] = updatedTask;
    return updatedTask;
  }

  // Supprimer une tâche
  deleteTask(id: string): boolean {
    const taskIndex = this.tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
      return false;
    }

    this.tasks.splice(taskIndex, 1);
    return true;
  }

  // Initialiser avec quelques tâches d'exemple
  initializeWithSampleData(): void {
    const sampleTasks: CreateTaskRequest[] = [
      {
        title: 'Configurer l\'environnement de développement',
        description: 'Installer Node.js, TypeScript et les dépendances du projet',
        status: TaskStatus.DONE
      },
      {
        title: 'Créer l\'API REST',
        description: 'Développer les endpoints pour la gestion des tâches',
        status: TaskStatus.PENDING
      },
      {
        title: 'Développer l\'interface utilisateur',
        description: 'Créer les composants React pour l\'affichage et la gestion des tâches',
        status: TaskStatus.PENDING
      }
    ];

    sampleTasks.forEach(taskData => this.createTask(taskData));
  }
} 