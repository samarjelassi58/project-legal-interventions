const dashboardService = require('../services/dashboard.service');

/**
 * Récupérer les statistiques du dashboard
 * @route GET /api/dashboard/stats
 */
exports.getStats = async (req, res, next) => {
  try {
    const stats = await dashboardService.getStats();
    res.json(stats);
  } catch (err) {
    next(err);
  }
};
