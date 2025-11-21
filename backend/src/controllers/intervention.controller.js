const interventionService = require('../services/intervention.service');

/**
 * Récupérer toutes les interventions
 * @route GET /api/interventions
 */
exports.getAllInterventions = async (req, res, next) => {
  try {
    const interventions = await interventionService.getAllInterventions();
    res.json(interventions);
  } catch (err) {
    next(err);
  }
};

/**
 * Récupérer une intervention par ID
 * @route GET /api/interventions/:id
 */
exports.getInterventionById = async (req, res, next) => {
  try {
    const intervention = await interventionService.getInterventionById(req.params.id);
    res.json(intervention);
  } catch (err) {
    if (err.message === 'Intervention non trouvée') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};

/**
 * Créer une nouvelle intervention
 * @route POST /api/interventions
 */
exports.createIntervention = async (req, res, next) => {
  try {
    const intervention = await interventionService.createIntervention(req.body);
    res.status(201).json(intervention);
  } catch (err) {
    next(err);
  }
};

/**
 * Modifier une intervention
 * @route PATCH /api/interventions/:id
 */
exports.updateIntervention = async (req, res, next) => {
  try {
    const intervention = await interventionService.updateIntervention(req.params.id, req.body);
    res.json(intervention);
  } catch (err) {
    if (err.message === 'Intervention non trouvée') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};

/**
 * Répondre à une intervention
 * @route POST /api/interventions/:id/repondre
 */
exports.repondreIntervention = async (req, res, next) => {
  try {
    const intervention = await interventionService.repondreIntervention(req.params.id, req.body.reponse);
    res.json(intervention);
  } catch (err) {
    if (err.message === 'Intervention non trouvée') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};

/**
 * Changer le statut d'une intervention
 * @route PATCH /api/interventions/:id/status
 */
exports.changeStatut = async (req, res, next) => {
  try {
    const intervention = await interventionService.changeStatut(req.params.id, req.body.statut);
    res.json(intervention);
  } catch (err) {
    if (err.message === 'Intervention non trouvée') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};

/**
 * Ajouter des pièces jointes à une intervention
 * @route POST /api/interventions/:id/pieces
 */
exports.addPiecesJointes = async (req, res, next) => {
  try {
    const piecesJointes = await interventionService.addPiecesJointes(req.params.id, req.files);
    res.status(201).json(piecesJointes);
  } catch (err) {
    if (err.message === 'Intervention non trouvée') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};

/**
 * Supprimer une intervention
 * @route DELETE /api/interventions/:id
 */
exports.deleteIntervention = async (req, res, next) => {
  try {
    await interventionService.deleteIntervention(req.params.id);
    res.json({ message: 'Intervention supprimée avec succès' });
  } catch (err) {
    if (err.message === 'Intervention non trouvée') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};
