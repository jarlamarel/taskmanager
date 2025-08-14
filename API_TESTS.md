# Tests de l'API - Application de Gestion de Tâches

## 🚀 Démarrage du Backend

```bash
cd backend
npm install
npm run dev
```

Le serveur sera accessible sur `http://localhost:3001`

## 📡 Endpoints de l'API

### Base URL
```
http://localhost:3001/api
```

### 1. Récupérer toutes les tâches

**GET** `/tasks`

```bash
curl http://localhost:3001/api/tasks
```

**Réponse attendue :**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "Configurer l'environnement de développement",
      "description": "Installer Node.js, TypeScript et les dépendances du projet",
      "status": "done",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### 2. Créer une nouvelle tâche

**POST** `/tasks`

```bash
curl -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Nouvelle tâche",
    "description": "Description de la nouvelle tâche",
    "status": "pending"
  }'
```

**Réponse attendue :**
```json
{
  "success": true,
  "data": {
    "id": "4",
    "title": "Nouvelle tâche",
    "description": "Description de la nouvelle tâche",
    "status": "pending",
    "createdAt": "2024-01-15T11:00:00.000Z",
    "updatedAt": "2024-01-15T11:00:00.000Z"
  }
}
```

### 3. Mettre à jour le statut d'une tâche

**PATCH** `/tasks/:id`

```bash
curl -X PATCH http://localhost:3001/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "done"
  }'
```

**Réponse attendue :**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "Configurer l'environnement de développement",
    "description": "Installer Node.js, TypeScript et les dépendances du projet",
    "status": "done",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T11:15:00.000Z"
  }
}
```

### 4. Supprimer une tâche

**DELETE** `/tasks/:id`

```bash
curl -X DELETE http://localhost:3001/api/tasks/1
```

**Réponse attendue :**
```json
{
  "success": true,
  "message": "Tâche supprimée avec succès"
}
```

## 🧪 Tests avec Postman

### Collection Postman

Vous pouvez importer cette collection dans Postman :

```json
{
  "info": {
    "name": "Task Management API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get All Tasks",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:3001/api/tasks",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3001",
          "path": ["api", "tasks"]
        }
      }
    },
    {
      "name": "Create Task",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"title\": \"Nouvelle tâche\",\n  \"description\": \"Description de la tâche\",\n  \"status\": \"pending\"\n}"
        },
        "url": {
          "raw": "http://localhost:3001/api/tasks",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3001",
          "path": ["api", "tasks"]
        }
      }
    },
    {
      "name": "Update Task Status",
      "request": {
        "method": "PATCH",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"status\": \"done\"\n}"
        },
        "url": {
          "raw": "http://localhost:3001/api/tasks/1",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3001",
          "path": ["api", "tasks", "1"]
        }
      }
    },
    {
      "name": "Delete Task",
      "request": {
        "method": "DELETE",
        "header": [],
        "url": {
          "raw": "http://localhost:3001/api/tasks/1",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3001",
          "path": ["api", "tasks", "1"]
        }
      }
    }
  ]
}
```

## 🔍 Tests de Validation

### Test avec données invalides

**Titre vide :**
```bash
curl -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "",
    "description": "Description",
    "status": "pending"
  }'
```

**Réponse attendue :**
```json
{
  "success": false,
  "error": "Le titre est requis"
}
```

### Test avec ID inexistant

```bash
curl -X PATCH http://localhost:3001/api/tasks/999 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "done"
  }'
```

**Réponse attendue :**
```json
{
  "success": false,
  "error": "Tâche non trouvée"
}
```

## 🏥 Health Check

**GET** `/health`

```bash
curl http://localhost:3001/health
```

**Réponse attendue :**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T11:00:00.000Z"
}
```

## 📊 Données d'exemple

L'API est initialisée avec 3 tâches d'exemple :

1. **Configurer l'environnement de développement** (Terminée)
2. **Créer l'API REST** (En cours)
3. **Développer l'interface utilisateur** (En cours)

## 🚨 Gestion d'erreurs

L'API retourne des codes de statut HTTP appropriés :

- `200` - Succès
- `201` - Créé avec succès
- `400` - Données invalides
- `404` - Ressource non trouvée
- `500` - Erreur serveur

Toutes les réponses suivent le format :
```json
{
  "success": boolean,
  "data": object | array,
  "error": string,
  "message": string
}
``` 