/**
 * Export de tous les services
 */

module.exports = {
  authService: require('./auth.service'),
  communeService: require('./commune.service'),
  themeService: require('./theme.service'),
  utilisateurService: require('./utilisateur.service'),
  interventionService: require('./intervention.service'),
  dashboardService: require('./dashboard.service')
};
