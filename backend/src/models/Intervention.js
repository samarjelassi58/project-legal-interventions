const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Intervention = sequelize.define('Intervention', {
  nomUsager: { type: DataTypes.STRING, allowNull: false },
  prenomUsager: { type: DataTypes.STRING, allowNull: false },
  question: { type: DataTypes.TEXT, allowNull: false },
  reponse: { type: DataTypes.TEXT, allowNull: true },
  statut: { type: DataTypes.ENUM('nouveau','en_cours','traite','archive','annule'), allowNull: false, defaultValue: 'nouveau' },
  dateCreation: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  dateReponse: { type: DataTypes.DATE, allowNull: true },
  satisfaction: { type: DataTypes.TINYINT, allowNull: true }
});

module.exports = Intervention;