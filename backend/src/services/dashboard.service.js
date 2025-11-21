const { Intervention, sequelize } = require('../models');

/**
 * Service de statistiques du dashboard
 */
class DashboardService {
  /**
   * Récupérer toutes les statistiques du dashboard
   * @returns {Object} Statistiques complètes
   */
  async getStats() {
    // Statistiques générales
    const total = await Intervention.count();
    const enCours = await Intervention.count({ where: { statut: 'en_cours' } });
    const traite = await Intervention.count({ where: { statut: 'traite' } });
    const archive = await Intervention.count({ where: { statut: 'archive' } });

    // Top 5 des thèmes les plus demandés
    const topThemes = await sequelize.query(
      `SELECT t.id, t.nom, COUNT(i.id) as count 
       FROM Themes t 
       LEFT JOIN Interventions i ON i.themeId = t.id 
       GROUP BY t.id, t.nom 
       ORDER BY count DESC 
       LIMIT 5`,
      { type: sequelize.QueryTypes.SELECT }
    );

    // Top 5 des communes avec le plus d'interventions
    const topCommunes = await sequelize.query(
      `SELECT c.id, c.nom, COUNT(i.id) as count 
       FROM Communes c 
       LEFT JOIN Interventions i ON i.communeId = c.id 
       GROUP BY c.id, c.nom 
       ORDER BY count DESC 
       LIMIT 5`,
      { type: sequelize.QueryTypes.SELECT }
    );

    return {
      total,
      enCours,
      traite,
      archive,
      topThemes,
      topCommunes
    };
  }
}

module.exports = new DashboardService();
