import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { TaskService } from '../services/taskService';
import { CreateTaskSchema, UpdateTaskSchema, TaskStatus } from '../types/task';

// Types pour les requêtes
interface CreateTaskRequest {
  Body: {
    title: string;
    description: string;
    status?: TaskStatus;
  };
}

interface UpdateTaskRequest {
  Params: {
    id: string;
  };
  Body: {
    status: TaskStatus;
  };
}

interface DeleteTaskRequest {
  Params: {
    id: string;
  };
}

export async function taskRoutes(fastify: FastifyInstance) {
  const taskService = new TaskService();
  
  // Initialiser avec des données d'exemple
  taskService.initializeWithSampleData();

  // GET /tasks - Récupérer toutes les tâches
  fastify.get('/tasks', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const tasks = taskService.getAllTasks();
      return reply.send({
        success: true,
        data: tasks
      });
    } catch (error) {
      return reply.status(500).send({
        success: false,
        error: 'Erreur lors de la récupération des tâches'
      });
    }
  });

  // POST /tasks - Créer une nouvelle tâche
  fastify.post<CreateTaskRequest>('/tasks', {
    schema: {
      body: {
        type: 'object',
        properties: {
          title: { type: 'string', minLength: 1, maxLength: 100 },
          description: { type: 'string', minLength: 1, maxLength: 500 },
          status: { type: 'string', enum: ['pending', 'done'] }
        },
        required: ['title', 'description']
      }
    }
  }, async (request: FastifyRequest<CreateTaskRequest>, reply: FastifyReply) => {
    try {
      const taskData = request.body;
      
      // Validation avec Zod
      const validatedData = CreateTaskSchema.parse(taskData);
      
      const newTask = taskService.createTask(validatedData);
      
      return reply.status(201).send({
        success: true,
        data: newTask
      });
    } catch (error) {
      if (error instanceof Error) {
        return reply.status(400).send({
          success: false,
          error: error.message
        });
      }
      
      return reply.status(500).send({
        success: false,
        error: 'Erreur lors de la création de la tâche'
      });
    }
  });

  // PATCH /tasks/:id - Mettre à jour le statut d'une tâche
  fastify.patch<UpdateTaskRequest>('/tasks/:id', {
    schema: {
      params: {
        type: 'object',
        properties: {
          id: { type: 'string' }
        },
        required: ['id']
      },
      body: {
        type: 'object',
        properties: {
          status: { type: 'string', enum: ['pending', 'done'] }
        },
        required: ['status']
      }
    }
  }, async (request: FastifyRequest<UpdateTaskRequest>, reply: FastifyReply) => {
    try {
      const { id } = request.params;
      const updateData = request.body;
      
      // Validation avec Zod
      const validatedData = UpdateTaskSchema.parse(updateData);
      
      const updatedTask = taskService.updateTask(id, validatedData);
      
      if (!updatedTask) {
        return reply.status(404).send({
          success: false,
          error: 'Tâche non trouvée'
        });
      }
      
      return reply.send({
        success: true,
        data: updatedTask
      });
    } catch (error) {
      if (error instanceof Error) {
        return reply.status(400).send({
          success: false,
          error: error.message
        });
      }
      
      return reply.status(500).send({
        success: false,
        error: 'Erreur lors de la mise à jour de la tâche'
      });
    }
  });

  // DELETE /tasks/:id - Supprimer une tâche
  fastify.delete<DeleteTaskRequest>('/tasks/:id', {
    schema: {
      params: {
        type: 'object',
        properties: {
          id: { type: 'string' }
        },
        required: ['id']
      }
    }
  }, async (request: FastifyRequest<DeleteTaskRequest>, reply: FastifyReply) => {
    try {
      const { id } = request.params;
      const deleted = taskService.deleteTask(id);
      
      if (!deleted) {
        return reply.status(404).send({
          success: false,
          error: 'Tâche non trouvée'
        });
      }
      
      return reply.send({
        success: true,
        message: 'Tâche supprimée avec succès'
      });
    } catch (error) {
      return reply.status(500).send({
        success: false,
        error: 'Erreur lors de la suppression de la tâche'
      });
    }
  });
} 