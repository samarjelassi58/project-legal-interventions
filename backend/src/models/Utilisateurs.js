const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Utilisateur = sequelize.define('Utilisateur', {
  nom: { type: DataTypes.STRING, allowNull: false },
  prenom: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  motDePasseHash: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('admin','agent','juriste'), allowNull: false, defaultValue: 'agent' }
});

module.exports = Utilisateur;