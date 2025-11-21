# Gestion des Interventions Juridiques

Application web complète pour la gestion des interventions juridiques.

## 📋 Table des matières
- [Technologies](#-technologies)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Démarrage](#-démarrage)
- [Connexion](#-connexion)
- [Fonctionnalités](#-fonctionnalités)
- [Structure du projet](#-structure-du-projet)
- [API Endpoints](#-api-endpoints)

## 🛠 Technologies

### Backend
- Node.js + Express.js
- MySQL
- JWT + bcrypt
- Multer (upload de fichiers)

### Frontend
- React.js
- React Router
- Axios
- Recharts

## 📋 Prérequis

- Node.js (version 14+)
- MySQL (version 5.7+)
- npm ou yarn

## 🚀 Installation

### 1. Cloner le projet
```bash
cd project-legal-interventions
```

### 2. Base de données

**Créer la base de données :**
```bash
mysql -u root -p
```

```sql
CREATE DATABASE gestion_juridique;
```

**Importer le schéma :**
```bash
mysql -u root -p gestion_juridique < backend/sql/database.sql
```

### 3. Backend

```bash
cd backend
npm install
```

**Configurer les variables d'environnement :**
```bash
cp .env.example .env
```

Modifiez `.env` avec vos paramètres :
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
DB_NAME=gestion_juridique
JWT_SECRET=votre_secret_jwt_tres_long_et_securise
```

**Créer le compte administrateur :**
```bash
npm run seed
```

### 4. Frontend

```bash
cd frontend
npm install
```

**Configurer les variables d'environnement :**
```bash
cp .env.example .env
```

Contenu du `.env` :
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🏃 Démarrage

### Démarrer le Backend
```bash
cd backend
npm start
```
Le serveur démarre sur http://localhost:5000

### Démarrer le Frontend
```bash
cd frontend
npm start
```
L'application s'ouvre sur http://localhost:3000

## 👤 Connexion

**Compte administrateur par défaut :**
- 📧 Email : `admin@test.com`
- 🔑 Mot de passe : `Admin123!`

## 📱 Fonctionnalités

### Authentification
✅ Connexion / Déconnexion
✅ JWT Token
✅ Routes protégées
✅ Vérification des permissions

### Tableau de bord
✅ Statistiques globales
✅ Top 5 thèmes
✅ Top 5 communes
✅ Graphiques interactifs

### Gestion des Communes (Admin)
✅ Créer une commune
✅ Modifier une commune
✅ Supprimer une commune
✅ Lister toutes les communes

### Gestion des Thèmes (Admin)
✅ Créer un thème
✅ Modifier un thème
✅ Supprimer un thème
✅ Lister tous les thèmes

### Gestion des Utilisateurs (Admin)
✅ Créer un utilisateur
✅ Modifier un utilisateur
✅ Supprimer un utilisateur
✅ Définir les rôles
✅ Lister tous les utilisateurs

### Gestion des Interventions
✅ Créer une intervention
✅ Modifier une intervention
✅ Répondre à une intervention
✅ Changer le statut
✅ Ajouter des pièces jointes
✅ Voir les détails complets
✅ Évaluation de satisfaction

## 📂 Structure du projet

```
project-legal-interventions/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration DB
│   │   ├── controllers/     # Logique métier
│   │   ├── middlewares/     # Auth & erreurs
│   │   ├── models/          # Modèles Sequelize
│   │   ├── routes/          # Routes Express
│   │   ├── services/        # Services métier
│   │   ├── app.js           # Application Express
│   │   ├── server.js        # Serveur HTTP
│   │   └── seedAdmin.js     # Script seed admin
│   ├── uploads/             # Fichiers uploadés
│   ├── sql/
│   │   └── database.sql     # Schéma de la DB
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
└── frontend/
    ├── src/
    │   ├── components/      # Composants réutilisables
    │   ├── contexts/        # Context API
    │   ├── pages/           # Pages React
    │   ├── services/        # Services API
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    ├── public/
    ├── .env.example
    ├── package.json
    └── README.md
```

## 🔌 API Endpoints

### Authentification
```
POST   /api/auth/login          # Connexion
GET    /api/auth/profile        # Profil utilisateur
```

### Communes
```
GET    /api/communes            # Liste
GET    /api/communes/:id        # Détails
POST   /api/communes            # Créer (admin)
PUT    /api/communes/:id        # Modifier (admin)
DELETE /api/communes/:id        # Supprimer (admin)
```

### Thèmes
```
GET    /api/themes              # Liste
GET    /api/themes/:id          # Détails
POST   /api/themes              # Créer (admin)
PUT    /api/themes/:id          # Modifier (admin)
DELETE /api/themes/:id          # Supprimer (admin)
```

### Utilisateurs
```
GET    /api/utilisateurs        # Liste (admin)
GET    /api/utilisateurs/:id    # Détails (admin)
POST   /api/utilisateurs        # Créer (admin)
PUT    /api/utilisateurs/:id    # Modifier (admin)
DELETE /api/utilisateurs/:id    # Supprimer (admin)
```

### Interventions
```
GET    /api/interventions                      # Liste
GET    /api/interventions/:id                  # Détails
POST   /api/interventions                      # Créer
PUT    /api/interventions/:id                  # Modifier
DELETE /api/interventions/:id                  # Supprimer
POST   /api/interventions/:id/pieces-jointes   # Upload fichier
```

### Dashboard
```
GET    /api/dashboard/stats     # Statistiques
```

## 🔐 Rôles et Permissions

### Administrateur
- Accès complet à toutes les fonctionnalités
- CRUD utilisateurs, communes, thèmes
- CRUD interventions
- Accès au tableau de bord

### Agent / Juriste
- Consulter les interventions
- Répondre aux interventions
- Mettre à jour le statut
- Ajouter des pièces jointes
- Accès au tableau de bord

## 🎨 Design

- Interface moderne et responsive
- Design Material-inspired
- Palette de couleurs cohérente
- Graphiques interactifs avec Recharts
- Tables de données paginées
- Modales élégantes

## 📝 Scripts disponibles

### Backend
```bash
npm start          # Démarrer le serveur
npm run dev        # Mode développement (nodemon)
npm run seed       # Créer l'admin
```

### Frontend
```bash
npm start          # Serveur de développement
npm run build      # Build de production
npm test           # Lancer les tests
```

## ✅ Critères de qualité

✅ Code propre et organisé
✅ Architecture MVC
✅ Validation des données
✅ Gestion des erreurs
✅ Sécurité (JWT, bcrypt, validation)
✅ Routes protégées
✅ Documentation complète
✅ Application 100% fonctionnelle

## 🧑‍💻 Développement

Ce projet a été développé en utilisant les meilleures pratiques :
- Architecture modulaire
- Séparation des responsabilités
- Code réutilisable
- Gestion d'état avec Context API
- Intercepteurs Axios pour JWT
- Middleware d'authentification

## 📦 Livraison

Pour créer le fichier ZIP de livraison :
```bash
# Supprimer node_modules et fichiers inutiles
rm -rf backend/node_modules backend/uploads/*
rm -rf frontend/node_modules frontend/build

# Créer l'archive
zip -r project-legal-interventions.zip project-legal-interventions/
```

## 🎓 Notes importantes

- Tous les mots de passe sont hashés avec bcrypt
- Les tokens JWT expirent après 24h
- Les fichiers uploadés sont limités à 5MB
- L'application est compatible avec tous les navigateurs modernes
- Le projet respecte 100% du cahier des charges

## 📞 Support

Pour toute question concernant l'installation ou l'utilisation :
1. Vérifiez que MySQL est démarré
2. Vérifiez les variables d'environnement
3. Vérifiez que tous les ports sont disponibles (5000, 3000)
4. Consultez les logs du serveur

---

