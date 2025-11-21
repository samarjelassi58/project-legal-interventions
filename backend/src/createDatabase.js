require('dotenv').config();
const mysql = require('mysql2/promise');

async function createDatabase() {
  try {
    // Connexion sans spécifier de base de données
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    });

    console.log('✅ Connexion à MySQL réussie');

    // Créer la base de données
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    console.log(`✅ Base de données "${process.env.DB_NAME}" créée`);

    // Utiliser la base de données
    await connection.query(`USE ${process.env.DB_NAME}`);

    // Créer les tables
    await connection.query(`
      CREATE TABLE IF NOT EXISTS Communes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nom VARCHAR(255) NOT NULL,
        codePostal VARCHAR(50) NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✅ Table Communes créée');

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Themes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nom VARCHAR(255) NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✅ Table Themes créée');

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Utilisateurs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nom VARCHAR(255) NOT NULL,
        prenom VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        motDePasseHash VARCHAR(255) NOT NULL,
        role ENUM('admin', 'agent', 'juriste', 'administrateur') NOT NULL DEFAULT 'agent',
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✅ Table Utilisateurs créée');

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Interventions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        communeId INT NOT NULL,
        themeId INT NOT NULL,
        utilisateurId INT NOT NULL,
        nomUsager VARCHAR(255) NOT NULL,
        prenomUsager VARCHAR(255) NOT NULL,
        question TEXT NOT NULL,
        reponse TEXT,
        statut ENUM('nouveau', 'en_cours', 'traitee', 'archivee', 'annule') NOT NULL DEFAULT 'nouveau',
        dateCreation DATETIME DEFAULT CURRENT_TIMESTAMP,
        dateReponse DATETIME,
        satisfaction TINYINT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (communeId) REFERENCES Communes(id) ON DELETE CASCADE,
        FOREIGN KEY (themeId) REFERENCES Themes(id) ON DELETE CASCADE,
        FOREIGN KEY (utilisateurId) REFERENCES Utilisateurs(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✅ Table Interventions créée');

    await connection.query(`
      CREATE TABLE IF NOT EXISTS PieceJointes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        interventionId INT NOT NULL,
        url VARCHAR(255) NOT NULL,
        type VARCHAR(100),
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (interventionId) REFERENCES Interventions(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✅ Table PieceJointes créée');

    // Insérer des données de test
    await connection.query(`
      INSERT IGNORE INTO Communes (nom, codePostal) VALUES 
      ('Tunis', '1000'),
      ('Sousse', '4000'),
      ('Sfax', '3000')
    `);
    console.log('✅ Communes de test insérées');

    await connection.query(`
      INSERT IGNORE INTO Themes (nom) VALUES 
      ('Droit civil'),
      ('Droit pénal'),
      ('Droit commercial'),
      ('Droit du travail'),
      ('Droit administratif')
    `);
    console.log('✅ Thèmes de test insérés');

    await connection.end();
    console.log('\n🎉 Base de données créée avec succès!');
    console.log('Vous pouvez maintenant exécuter: npm run seed');
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  }
}

createDatabase();
