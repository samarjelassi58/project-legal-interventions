const sequelize = require('../config/db');
const Commune = require('./Commune');
const Theme = require('./Theme');
const Utilisateur = require('./Utilisateurs');
const Intervention = require('./Intervention');
const PieceJointe = require('./PieceJointe');

// Associations
Commune.hasMany(Intervention, { foreignKey: 'communeId' });
Intervention.belongsTo(Commune, { foreignKey: 'communeId' });

Theme.hasMany(Intervention, { foreignKey: 'themeId' });
Intervention.belongsTo(Theme, { foreignKey: 'themeId' });

Utilisateur.hasMany(Intervention, { foreignKey: 'utilisateurId' });
Intervention.belongsTo(Utilisateur, { foreignKey: 'utilisateurId' });

Intervention.hasMany(PieceJointe, { foreignKey: 'interventionId', onDelete: 'CASCADE' });
PieceJointe.belongsTo(Intervention, { foreignKey: 'interventionId' });

module.exports = {
  sequelize,
  Commune,
  Theme,
  Utilisateur,
  Intervention,
  PieceJointe
};