const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Commune = sequelize.define('Commune', {
  nom: { type: DataTypes.STRING, allowNull: false },
  codePostal: { type: DataTypes.STRING, allowNull: false }
});

module.exports = Commune;