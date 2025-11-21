const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const themeController = require('../controllers/theme.controller');

// Validation middleware
const validateTheme = [
  body('nom').notEmpty().withMessage('Le nom est requis'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

/**
 * @route GET /api/themes
 * @desc Récupérer tous les thèmes
 * @access Admin
 */
router.get('/', authenticateJWT, authorizeRoles('admin'), themeController.getAllThemes);

/**
 * @route GET /api/themes/:id
 * @desc Récupérer un thème par ID
 * @access Admin
 */
router.get('/:id', authenticateJWT, authorizeRoles('admin'), themeController.getThemeById);

/**
 * @route POST /api/themes
 * @desc Créer un nouveau thème
 * @access Admin
 */
router.post('/', authenticateJWT, authorizeRoles('admin'), validateTheme, themeController.createTheme);

/**
 * @route PUT /api/themes/:id
 * @desc Modifier un thème
 * @access Admin
 */
router.put('/:id', authenticateJWT, authorizeRoles('admin'), themeController.updateTheme);

/**
 * @route DELETE /api/themes/:id
 * @desc Supprimer un thème
 * @access Admin
 */
router.delete('/:id', authenticateJWT, authorizeRoles('admin'), themeController.deleteTheme);

module.exports = router;
