const communeService = require('../services/commune.service');

/**
 * Récupérer toutes les communes
 * @route GET /api/communes
 */
exports.getAllCommunes = async (req, res, next) => {
  try {
    const communes = await communeService.getAllCommunes();
    res.json(communes);
  } catch (err) {
    next(err);
  }
};

/**
 * Récupérer une commune par ID
 * @route GET /api/communes/:id
 */
exports.getCommuneById = async (req, res, next) => {
  try {
    const commune = await communeService.getCommuneById(req.params.id);
    res.json(commune);
  } catch (err) {
    if (err.message === 'Commune non trouvée') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};

/**
 * Créer une nouvelle commune
 * @route POST /api/communes
 */
exports.createCommune = async (req, res, next) => {
  try {
    const newCommune = await communeService.createCommune(req.body);
    res.status(201).json(newCommune);
  } catch (err) {
    next(err);
  }
};

/**
 * Modifier une commune
 * @route PUT /api/communes/:id
 */
exports.updateCommune = async (req, res, next) => {
  try {
    const commune = await communeService.updateCommune(req.params.id, req.body);
    res.json(commune);
  } catch (err) {
    if (err.message === 'Commune non trouvée') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};

/**
 * Supprimer une commune
 * @route DELETE /api/communes/:id
 */
exports.deleteCommune = async (req, res, next) => {
  try {
    await communeService.deleteCommune(req.params.id);
    res.json({ message: 'Commune supprimée avec succès' });
  } catch (err) {
    if (err.message === 'Commune non trouvée') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};
