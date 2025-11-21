const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const communeController = require('../controllers/commune.controller');

// Validation middleware
const validateCommune = [
  body('nom').notEmpty().withMessage('Le nom est requis'),
  body('codePostal').notEmpty().withMessage('Le code postal est requis'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

/**
 * @route GET /api/communes
 * @desc Récupérer toutes les communes
 * @access Admin
 */
router.get('/', authenticateJWT, authorizeRoles('admin'), communeController.getAllCommunes);

/**
 * @route GET /api/communes/:id
 * @desc Récupérer une commune par ID
 * @access Admin
 */
router.get('/:id', authenticateJWT, authorizeRoles('admin'), communeController.getCommuneById);

/**
 * @route POST /api/communes
 * @desc Créer une nouvelle commune
 * @access Admin
 */
router.post('/', authenticateJWT, authorizeRoles('admin'), validateCommune, communeController.createCommune);

/**
 * @route PUT /api/communes/:id
 * @desc Modifier une commune
 * @access Admin
 */
router.put('/:id', authenticateJWT, authorizeRoles('admin'), communeController.updateCommune);

/**
 * @route DELETE /api/communes/:id
 * @desc Supprimer une commune
 * @access Admin
 */
router.delete('/:id', authenticateJWT, authorizeRoles('admin'), communeController.deleteCommune);

module.exports = router;