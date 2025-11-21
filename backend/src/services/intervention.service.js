const { Intervention, PieceJointe, Commune, Theme, Utilisateur } = require('../models');

/**
 * Service de gestion des interventions
 */
class InterventionService {
  /**
   * Récupérer toutes les interventions avec leurs relations
   * @returns {Array} Liste des interventions
   */
  async getAllInterventions() {
    return await Intervention.findAll({
      include: [
        { model: Commune, attributes: ['id', 'nom', 'codePostal'] },
        { model: Theme, attributes: ['id', 'nom'] },
        { model: Utilisateur, attributes: ['id', 'nom', 'prenom', 'email'] },
        { model: PieceJointe, attributes: ['id', 'url', 'type'] }
      ],
      order: [['dateCreation', 'DESC']]
    });
  }

  /**
   * Récupérer une intervention par ID avec ses relations
   * @param {number} id - ID de l'intervention
   * @returns {Object} Intervention trouvée
   */
  async getInterventionById(id) {
    const intervention = await Intervention.findByPk(id, {
      include: [
        { model: Commune, attributes: ['id', 'nom', 'codePostal'] },
        { model: Theme, attributes: ['id', 'nom'] },
        { model: Utilisateur, attributes: ['id', 'nom', 'prenom', 'email'] },
        { model: PieceJointe, attributes: ['id', 'url', 'type'] }
      ]
    });
    if (!intervention) {
      throw new Error('Intervention non trouvée');
    }
    return intervention;
  }

  /**
   * Créer une nouvelle intervention
   * @param {Object} data - Données de l'intervention
   * @returns {Object} Intervention créée
   */
  async createIntervention(data) {
    const { communeId, themeId, utilisateurId, nomUsager, prenomUsager, question } = data;
    return await Intervention.create({
      communeId,
      themeId,
      utilisateurId,
      nomUsager,
      prenomUsager,
      question
    });
  }

  /**
   * Modifier une intervention
   * @param {number} id - ID de l'intervention
   * @param {Object} data - Nouvelles données
   * @returns {Object} Intervention modifiée
   */
  async updateIntervention(id, data) {
    const intervention = await Intervention.findByPk(id);
    if (!intervention) {
      throw new Error('Intervention non trouvée');
    }
    await intervention.update(data);
    return intervention;
  }

  /**
   * Répondre à une intervention
   * @param {number} id - ID de l'intervention
   * @param {string} reponse - Texte de la réponse
   * @returns {Object} Intervention mise à jour
   */
  async repondreIntervention(id, reponse) {
    const intervention = await Intervention.findByPk(id);
    if (!intervention) {
      throw new Error('Intervention non trouvée');
    }

    intervention.reponse = reponse;
    intervention.dateReponse = new Date();
    intervention.statut = 'traite';
    await intervention.save();

    return intervention;
  }

  /**
   * Changer le statut d'une intervention
   * @param {number} id - ID de l'intervention
   * @param {string} statut - Nouveau statut
   * @returns {Object} Intervention mise à jour
   */
  async changeStatut(id, statut) {
    const intervention = await Intervention.findByPk(id);
    if (!intervention) {
      throw new Error('Intervention non trouvée');
    }

    intervention.statut = statut;
    await intervention.save();

    return intervention;
  }

  /**
   * Ajouter des pièces jointes à une intervention
   * @param {number} id - ID de l'intervention
   * @param {Array} files - Fichiers uploadés
   * @returns {Array} Pièces jointes créées
   */
  async addPiecesJointes(id, files) {
    const intervention = await Intervention.findByPk(id);
    if (!intervention) {
      throw new Error('Intervention non trouvée');
    }

    const saved = [];
    for (const file of files) {
      const url = `${process.env.UPLOAD_DIR || 'uploads'}/${file.filename}`;
      const pj = await PieceJointe.create({
        interventionId: intervention.id,
        url,
        type: file.mimetype
      });
      saved.push(pj);
    }

    return saved;
  }

  /**
   * Supprimer une intervention
   * @param {number} id - ID de l'intervention
   * @returns {boolean} Succès de la suppression
   */
  async deleteIntervention(id) {
    const intervention = await Intervention.findByPk(id);
    if (!intervention) {
      throw new Error('Intervention non trouvée');
    }
    await intervention.destroy();
    return true;
  }
}

module.exports = new InterventionService();
