# Backend - Legal Interventions

Application backend pour la gestion des interventions juridiques, développée avec Node.js, Express.js et MySQL.

## 📋 Prérequis

- **Node.js** : v16 ou supérieur
- **MySQL** : v8 ou supérieur
- **npm** : v7 ou supérieur

## 🚀 Installation

### 1. Cloner le projet

```bash
cd backend
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer la base de données

#### 3.1. Créer la base de données MySQL

```bash
mysql -u root -p < sql/database.sql
```

Ou manuellement :
1. Se connecter à MySQL : `mysql -u root -p`
2. Exécuter : `source sql/database.sql`

#### 3.2. Configurer les variables d'environnement

Créer un fichier `.env` à la racine du dossier backend :

```bash
cp .env.example .env
```

Modifier le fichier `.env` avec vos informations :

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=legal_interventions
DB_USER=root
DB_PASSWORD=votre_mot_de_passe_mysql

JWT_SECRET=votre_secret_jwt_tres_long_et_aleatoire
JWT_EXPIRES_IN=7d

PORT=4000
UPLOAD_DIR=./uploads
```

### 4. Créer l'utilisateur administrateur

```bash
npm run seed
```

Cela créera l'utilisateur admin avec les identifiants suivants :
- **Email** : `admin@test.com`
- **Mot de passe** : `Admin123!`

### 5. Lancer l'application

#### Mode développement (avec nodemon)
```bash
npm run dev
```

#### Mode production
```bash
npm start
```

Le serveur sera accessible sur `http://localhost:4000`

## 📁 Structure du projet

```
backend/
├── src/
│   ├── config/          # Configuration (DB)
│   ├── middlewares/     # Middlewares (auth, erreurs)
│   ├── models/          # Modèles Sequelize
│   ├── routes/          # Routes API
│   ├── uploads/         # Fichiers uploadés
│   ├── app.js           # Configuration Express
│   ├── server.js        # Point d'entrée
│   └── seedAdmin.js     # Script de création admin
├── sql/
│   └── database.sql     # Script SQL
├── .env.example         # Template des variables
├── package.json
└── README.md
```

## 🔑 API Endpoints

### Authentification
- `POST /api/auth/login` - Connexion (email, motDePasse)

### Communes (Admin uniquement)
- `GET /api/communes` - Liste toutes les communes
- `GET /api/communes/:id` - Détails d'une commune
- `POST /api/communes` - Créer une commune
- `PUT /api/communes/:id` - Modifier une commune
- `DELETE /api/communes/:id` - Supprimer une commune

### Thèmes (Admin uniquement)
- `GET /api/themes` - Liste tous les thèmes
- `GET /api/themes/:id` - Détails d'un thème
- `POST /api/themes` - Créer un thème
- `PUT /api/themes/:id` - Modifier un thème
- `DELETE /api/themes/:id` - Supprimer un thème

### Utilisateurs (Admin uniquement)
- `GET /api/utilisateurs` - Liste tous les utilisateurs
- `POST /api/utilisateurs` - Créer un utilisateur
- `PUT /api/utilisateurs/:id` - Modifier un utilisateur
- `DELETE /api/utilisateurs/:id` - Supprimer un utilisateur

### Interventions (Authentifié)
- `GET /api/interventions` - Liste toutes les interventions
- `GET /api/interventions/:id` - Détails d'une intervention
- `POST /api/interventions` - Créer une intervention
- `PATCH /api/interventions/:id` - Modifier une intervention
- `POST /api/interventions/:id/repondre` - Répondre à une intervention (agent/juriste)
- `PATCH /api/interventions/:id/status` - Changer le statut (agent/juriste)
- `POST /api/interventions/:id/pieces` - Ajouter des pièces jointes

### Dashboard (Admin uniquement)
- `GET /api/dashboard/stats` - Statistiques complètes

## 🔐 Authentification

Toutes les requêtes (sauf `/api/auth/login`) nécessitent un token JWT dans le header :

```
Authorization: Bearer <votre_token_jwt>
```

## 👥 Rôles et Permissions

### Admin
- Accès complet à toutes les fonctionnalités
- CRUD sur communes, thèmes, utilisateurs
- Accès au dashboard

### Agent / Juriste
- Consulter les interventions
- Répondre aux interventions
- Modifier le statut
- Ajouter des pièces jointes

## 🛠️ Technologies utilisées

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MySQL** - Base de données
- **Sequelize** - ORM
- **JWT** - Authentification
- **bcrypt** - Hashage de mots de passe
- **multer** - Upload de fichiers
- **express-validator** - Validation des données

## 📝 Scripts disponibles

```bash
npm start          # Lancer en mode production
npm run dev        # Lancer en mode développement avec nodemon
npm run seed       # Créer l'utilisateur administrateur
```

## ⚠️ Notes importantes

1. **Sécurité** : 
   - Changez le `JWT_SECRET` dans `.env`
   - Utilisez un mot de passe fort pour MySQL
   - Ne commitez jamais le fichier `.env`

2. **Base de données** :
   - Sequelize gère automatiquement les tables via `sync()`
   - Le script SQL est fourni pour référence

3. **Uploads** :
   - Les fichiers sont stockés dans `./uploads`
   - Maximum 6 fichiers par intervention
   - Accessible via `/uploads/<filename>`

## 🐛 Dépannage

### Erreur de connexion MySQL
```bash
Error: Access denied for user 'root'@'localhost'
```
➡️ Vérifier les identifiants dans `.env`

### Port déjà utilisé
```bash
Error: listen EADDRINUSE: address already in use :::4000
```
➡️ Changer le port dans `.env` ou arrêter le processus utilisant le port 4000

### Module non trouvé
```bash
Error: Cannot find module 'xxx'
```
➡️ Exécuter `npm install`

## 📧 Contact

Pour toute question, contacter l'administrateur du projet.

---
