const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const PieceJointe = sequelize.define('PieceJointe', {
  url: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.STRING, allowNull: true }
});

module.exports = PieceJointe;