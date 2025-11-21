const utilisateurService = require('../services/utilisateur.service');

/**
 * Récupérer tous les utilisateurs
 * @route GET /api/utilisateurs
 */
exports.getAllUtilisateurs = async (req, res, next) => {
  try {
    const utilisateurs = await utilisateurService.getAllUtilisateurs();
    res.json(utilisateurs);
  } catch (err) {
    next(err);
  }
};

/**
 * Récupérer un utilisateur par ID
 * @route GET /api/utilisateurs/:id
 */
exports.getUtilisateurById = async (req, res, next) => {
  try {
    const utilisateur = await utilisateurService.getUtilisateurById(req.params.id);
    res.json(utilisateur);
  } catch (err) {
    if (err.message === 'Utilisateur non trouvé') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};

/**
 * Créer un nouvel utilisateur
 * @route POST /api/utilisateurs
 */
exports.createUtilisateur = async (req, res, next) => {
  try {
    const utilisateur = await utilisateurService.createUtilisateur(req.body);
    res.status(201).json(utilisateur);
  } catch (err) {
    next(err);
  }
};

/**
 * Modifier un utilisateur
 * @route PUT /api/utilisateurs/:id
 */
exports.updateUtilisateur = async (req, res, next) => {
  try {
    const utilisateur = await utilisateurService.updateUtilisateur(req.params.id, req.body);
    res.json(utilisateur);
  } catch (err) {
    if (err.message === 'Utilisateur non trouvé') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};

/**
 * Supprimer un utilisateur
 * @route DELETE /api/utilisateurs/:id
 */
exports.deleteUtilisateur = async (req, res, next) => {
  try {
    await utilisateurService.deleteUtilisateur(req.params.id);
    res.json({ message: 'Utilisateur supprimé avec succès' });
  } catch (err) {
    if (err.message === 'Utilisateur non trouvé') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};
