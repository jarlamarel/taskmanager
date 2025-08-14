# Application de Gestion de Tâches

Une application fullstack moderne pour la gestion de tâches d'équipe, développée avec TypeScript, Fastify (backend) et React (frontend).

## 🚀 Fonctionnalités

### Backend (Fastify + TypeScript)
- ✅ API REST complète avec validation Zod
- ✅ Gestion des tâches (CRUD)
- ✅ Stockage en mémoire avec données d'exemple
- ✅ Gestion d'erreurs robuste
- ✅ Configuration CORS
- ✅ Types TypeScript stricts

### Frontend (React + TypeScript)
- ✅ Interface utilisateur moderne avec Tailwind CSS
- ✅ Gestion d'état avec TanStack Query et Zustand
- ✅ Formulaires avec React Hook Form et validation Zod
- ✅ Composants réutilisables
- ✅ Filtrage des tâches (Toutes, En cours, Terminées)
- ✅ Statistiques en temps réel
- ✅ Design responsive

## 🛠️ Technologies Utilisées

### Backend
- **Fastify** - Framework web rapide et moderne
- **TypeScript** - Typage statique
- **Zod** - Validation de schémas
- **@fastify/cors** - Gestion CORS

### Frontend
- **React 18** - Bibliothèque UI
- **TypeScript** - Typage statique
- **Vite** - Build tool rapide
- **Tailwind CSS** - Framework CSS utilitaire
- **TanStack Query** - Gestion de cache et requêtes
- **Zustand** - Gestion d'état globale
- **React Hook Form** - Gestion de formulaires
- **Zod** - Validation côté client
- **Lucide React** - Icônes modernes

## 📦 Installation

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation complète

1. **Cloner le projet**
```bash
git clone <repository-url>
cd task-management-app
```

2. **Installer toutes les dépendances**
```bash
npm run install:all
```

### Installation manuelle

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

## 🚀 Démarrage

### Démarrage complet (backend + frontend)
```bash
npm run dev
```

### Démarrage séparé

#### Backend uniquement
```bash
npm run dev:backend
```

#### Frontend uniquement
```bash
npm run dev:frontend
```

## 📡 API Endpoints

L'API est disponible sur `http://localhost:3001/api`

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/tasks` | Récupérer toutes les tâches |
| `POST` | `/tasks` | Créer une nouvelle tâche |
| `PATCH` | `/tasks/:id` | Mettre à jour le statut d'une tâche |
| `DELETE` | `/tasks/:id` | Supprimer une tâche |

### Exemples de requêtes

#### Créer une tâche
```bash
curl -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Nouvelle tâche",
    "description": "Description de la tâche",
    "status": "pending"
  }'
```

#### Récupérer toutes les tâches
```bash
curl http://localhost:3001/api/tasks
```

## 🏗️ Structure du Projet

```
task-management-app/
├── backend/                 # API Fastify
│   ├── src/
│   │   ├── types/          # Types TypeScript
│   │   ├── services/       # Logique métier
│   │   ├── routes/         # Routes API
│   │   └── index.ts        # Point d'entrée
│   ├── package.json
│   └── tsconfig.json
├── frontend/               # Application React
│   ├── src/
│   │   ├── components/     # Composants React
│   │   ├── hooks/          # Hooks personnalisés
│   │   ├── services/       # Services API
│   │   ├── stores/         # Stores Zustand
│   │   ├── types/          # Types TypeScript
│   │   ├── utils/          # Utilitaires
│   │   ├── App.tsx         # Composant principal
│   │   └── main.tsx        # Point d'entrée
│   ├── package.json
│   └── vite.config.ts
├── package.json            # Scripts globaux
└── README.md
```

## 🎨 Fonctionnalités de l'Interface

### Gestion des Tâches
- ✅ **Création** : Formulaire avec validation en temps réel
- ✅ **Affichage** : Cartes avec informations détaillées
- ✅ **Modification** : Toggle du statut (En cours ↔ Terminée)
- ✅ **Suppression** : Confirmation avant suppression
- ✅ **Filtrage** : Par statut (Toutes, En cours, Terminées)

### Statistiques
- 📊 Nombre total de tâches
- 📊 Tâches en cours
- 📊 Tâches terminées

### UX/UI
- 🎨 Design moderne et responsive
- ⚡ Animations et transitions fluides
- 🔄 États de chargement
- ❌ Gestion d'erreurs utilisateur
- 📱 Interface mobile-friendly

## 🔧 Configuration

### Variables d'environnement

#### Backend
```env
PORT=3001
HOST=0.0.0.0
```

#### Frontend
L'URL de l'API est configurée dans `frontend/src/services/api.ts`

## 🧪 Tests

### Backend
```bash
cd backend
npm test
```

### Frontend
```bash
cd frontend
npm test
```

## 📦 Build

### Build complet
```bash
npm run build
```

### Build séparé

#### Backend
```bash
npm run build:backend
```

#### Frontend
```bash
npm run build:frontend
```

## 🚀 Déploiement

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

Développé dans le cadre d'un test technique.

---

**Note** : Cette application utilise un stockage en mémoire pour les données. Les données seront perdues au redémarrage du serveur. Pour une utilisation en production, il est recommandé d'implémenter une base de données persistante. 