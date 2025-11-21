-- Script de création de la base de données pour Legal Interventions
-- Base de données MySQL

DROP DATABASE IF EXISTS legal_interventions;
CREATE DATABASE legal_interventions CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE legal_interventions;

-- Table Communes
CREATE TABLE Communes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  codePostal VARCHAR(50) NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table Themes
CREATE TABLE Themes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table Utilisateurs
CREATE TABLE Utilisateurs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  prenom VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  motDePasseHash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'agent', 'juriste') NOT NULL DEFAULT 'agent',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table Interventions
CREATE TABLE Interventions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  communeId INT NOT NULL,
  themeId INT NOT NULL,
  utilisateurId INT NOT NULL,
  nomUsager VARCHAR(255) NOT NULL,
  prenomUsager VARCHAR(255) NOT NULL,
  question TEXT NOT NULL,
  reponse TEXT,
  statut ENUM('nouveau', 'en_cours', 'traite', 'archive', 'annule') NOT NULL DEFAULT 'nouveau',
  dateCreation DATETIME DEFAULT CURRENT_TIMESTAMP,
  dateReponse DATETIME,
  satisfaction TINYINT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (communeId) REFERENCES Communes(id) ON DELETE CASCADE,
  FOREIGN KEY (themeId) REFERENCES Themes(id) ON DELETE CASCADE,
  FOREIGN KEY (utilisateurId) REFERENCES Utilisateurs(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table PieceJointes
CREATE TABLE PieceJointes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  interventionId INT NOT NULL,
  url VARCHAR(255) NOT NULL,
  type VARCHAR(100),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (interventionId) REFERENCES Interventions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Données de test (optionnel)
INSERT INTO Communes (nom, codePostal) VALUES 
('Tunis', '1000'),
('Sousse', '4000'),
('Sfax', '3000');

INSERT INTO Themes (nom) VALUES 
('Droit civil'),
('Droit pénal'),
('Droit commercial'),
('Droit du travail'),
('Droit administratif');

-- Note: L'utilisateur admin sera créé via le script seedAdmin.js
-- Email: admin@test.com
-- Mot de passe: Admin123!
