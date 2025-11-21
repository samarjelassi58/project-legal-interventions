const themeService = require('../services/theme.service');

/**
 * Récupérer tous les thèmes
 * @route GET /api/themes
 */
exports.getAllThemes = async (req, res, next) => {
  try {
    const themes = await themeService.getAllThemes();
    res.json(themes);
  } catch (err) {
    next(err);
  }
};

/**
 * Récupérer un thème par ID
 * @route GET /api/themes/:id
 */
exports.getThemeById = async (req, res, next) => {
  try {
    const theme = await themeService.getThemeById(req.params.id);
    res.json(theme);
  } catch (err) {
    if (err.message === 'Thème non trouvé') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};

/**
 * Créer un nouveau thème
 * @route POST /api/themes
 */
exports.createTheme = async (req, res, next) => {
  try {
    const newTheme = await themeService.createTheme(req.body);
    res.status(201).json(newTheme);
  } catch (err) {
    next(err);
  }
};

/**
 * Modifier un thème
 * @route PUT /api/themes/:id
 */
exports.updateTheme = async (req, res, next) => {
  try {
    const theme = await themeService.updateTheme(req.params.id, req.body);
    res.json(theme);
  } catch (err) {
    if (err.message === 'Thème non trouvé') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};

/**
 * Supprimer un thème
 * @route DELETE /api/themes/:id
 */
exports.deleteTheme = async (req, res, next) => {
  try {
    await themeService.deleteTheme(req.params.id);
    res.json({ message: 'Thème supprimé avec succès' });
  } catch (err) {
    if (err.message === 'Thème non trouvé') {
      return res.status(404).json({ message: err.message });
    }
    next(err);
  }
};
