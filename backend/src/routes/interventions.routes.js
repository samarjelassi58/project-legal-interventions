const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const multer = require('multer');
const fs = require('fs');
const { authenticateJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const interventionController = require('../controllers/intervention.controller');

// Configuration multer pour l'upload
const uploadDir = process.env.UPLOAD_DIR || './uploads';
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

// Validation middleware pour création
const validateIntervention = [
  body('communeId').isInt().withMessage('ID commune invalide'),
  body('themeId').isInt().withMessage('ID thème invalide'),
  body('utilisateurId').isInt().withMessage('ID utilisateur invalide'),
  body('nomUsager').notEmpty().withMessage('Nom usager requis'),
  body('prenomUsager').notEmpty().withMessage('Prénom usager requis'),
  body('question').notEmpty().withMessage('Question requise'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Validation pour réponse
const validateReponse = [
  body('reponse').notEmpty().withMessage('La réponse est requise'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Validation pour statut
const validateStatut = [
  body('statut').isIn(['nouveau', 'en_cours', 'traite', 'archive', 'annule']).withMessage('Statut invalide'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

/**
 * @route GET /api/interventions
 * @desc Récupérer toutes les interventions
 * @access Authentifié
 */
router.get('/', authenticateJWT, interventionController.getAllInterventions);

/**
 * @route GET /api/interventions/:id
 * @desc Récupérer une intervention par ID
 * @access Authentifié
 */
router.get('/:id', authenticateJWT, interventionController.getInterventionById);

/**
 * @route POST /api/interventions
 * @desc Créer une nouvelle intervention
 * @access Authentifié
 */
router.post('/', authenticateJWT, validateIntervention, interventionController.createIntervention);

/**
 * @route PATCH /api/interventions/:id
 * @desc Modifier une intervention
 * @access Authentifié
 */
router.patch('/:id', authenticateJWT, interventionController.updateIntervention);

/**
 * @route POST /api/interventions/:id/repondre
 * @desc Répondre à une intervention
 * @access Agent/Juriste/Admin
 */
router.post('/:id/repondre', authenticateJWT, authorizeRoles('agent', 'juriste', 'admin'), validateReponse, interventionController.repondreIntervention);

/**
 * @route PATCH /api/interventions/:id/status
 * @desc Changer le statut d'une intervention
 * @access Agent/Juriste/Admin
 */
router.patch('/:id/status', authenticateJWT, authorizeRoles('agent', 'juriste', 'admin'), validateStatut, interventionController.changeStatut);

/**
 * @route POST /api/interventions/:id/pieces
 * @desc Ajouter des pièces jointes
 * @access Authentifié
 */
router.post('/:id/pieces', authenticateJWT, upload.array('files', 6), interventionController.addPiecesJointes);

/**
 * @route DELETE /api/interventions/:id
 * @desc Supprimer une intervention
 * @access Admin
 */
router.delete('/:id', authenticateJWT, authorizeRoles('admin'), interventionController.deleteIntervention);

module.exports = router;