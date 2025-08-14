import Fastify from 'fastify';
import cors from '@fastify/cors';
import { taskRoutes } from './routes/taskRoutes';

const fastify = Fastify({
  logger: true
});

// Configuration CORS
await fastify.register(cors, {
  origin: ['http://localhost:5173', 'http://localhost:3000'], // Frontend URLs
  credentials: true
});

// Enregistrer les routes
await fastify.register(taskRoutes, { prefix: '/api' });

// Route de santé
fastify.get('/health', async (request, reply) => {
  return { status: 'OK', timestamp: new Date().toISOString() };
});

// Gestion des erreurs globales
fastify.setErrorHandler((error, request, reply) => {
  fastify.log.error(error);
  
  if (error.validation) {
    return reply.status(400).send({
      success: false,
      error: 'Données invalides',
      details: error.validation
    });
  }
  
  return reply.status(500).send({
    success: false,
    error: 'Erreur interne du serveur'
  });
});

// Démarrer le serveur
const start = async () => {
  try {
    const port = process.env.PORT ? parseInt(process.env.PORT) : 3001;
    const host = process.env.HOST || '0.0.0.0';
    
    await fastify.listen({ port, host });
    
    console.log(`🚀 Serveur démarré sur http://${host}:${port}`);
    console.log(`📋 API disponible sur http://${host}:${port}/api/tasks`);
    console.log(`💚 Health check sur http://${host}:${port}/health`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start(); 