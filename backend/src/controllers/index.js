/**
 * Export de tous les controllers
 */

module.exports = {
  authController: require('./auth.controller'),
  communeController: require('./commune.controller'),
  themeController: require('./theme.controller'),
  utilisateurController: require('./utilisateur.controller'),
  interventionController: require('./intervention.controller'),
  dashboardController: require('./dashboard.controller')
};
