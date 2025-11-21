const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const utilisateurController = require('../controllers/utilisateur.controller');

// Validation middleware pour la création
const validateUtilisateur = [
  body('nom').notEmpty().withMessage('Le nom est requis'),
  body('prenom').notEmpty().withMessage('Le prénom est requis'),
  body('email').isEmail().withMessage('Email invalide'),
  body('motDePasse').isLength({ min: 6 }).withMessage('Mot de passe minimum 6 caractères'),
  body('role').isIn(['admin', 'agent', 'juriste']).withMessage('Rôle invalide'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

/**
 * @route GET /api/utilisateurs
 * @desc Récupérer tous les utilisateurs
 * @access Admin
 */
router.get('/', authenticateJWT, authorizeRoles('admin'), utilisateurController.getAllUtilisateurs);

/**
 * @route GET /api/utilisateurs/:id
 * @desc Récupérer un utilisateur par ID
 * @access Admin
 */
router.get('/:id', authenticateJWT, authorizeRoles('admin'), utilisateurController.getUtilisateurById);

/**
 * @route POST /api/utilisateurs
 * @desc Créer un nouvel utilisateur
 * @access Admin
 */
router.post('/', authenticateJWT, authorizeRoles('admin'), validateUtilisateur, utilisateurController.createUtilisateur);

/**
 * @route PUT /api/utilisateurs/:id
 * @desc Modifier un utilisateur
 * @access Admin
 */
router.put('/:id', authenticateJWT, authorizeRoles('admin'), utilisateurController.updateUtilisateur);

/**
 * @route DELETE /api/utilisateurs/:id
 * @desc Supprimer un utilisateur
 * @access Admin
 */
router.delete('/:id', authenticateJWT, authorizeRoles('admin'), utilisateurController.deleteUtilisateur);

module.exports = router;