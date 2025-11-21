const { Commune } = require('../models');

/**
 * Service de gestion des communes
 */
class CommuneService {
  /**
   * Récupérer toutes les communes
   * @returns {Array} Liste des communes
   */
  async getAllCommunes() {
    return await Commune.findAll({ order: [['nom', 'ASC']] });
  }

  /**
   * Récupérer une commune par ID
   * @param {number} id - ID de la commune
   * @returns {Object} Commune trouvée
   */
  async getCommuneById(id) {
    const commune = await Commune.findByPk(id);
    if (!commune) {
      throw new Error('Commune non trouvée');
    }
    return commune;
  }

  /**
   * Créer une nouvelle commune
   * @param {Object} data - Données de la commune
   * @returns {Object} Commune créée
   */
  async createCommune(data) {
    const { nom, codePostal } = data;
    return await Commune.create({ nom, codePostal });
  }

  /**
   * Modifier une commune
   * @param {number} id - ID de la commune
   * @param {Object} data - Nouvelles données
   * @returns {Object} Commune modifiée
   */
  async updateCommune(id, data) {
    const commune = await this.getCommuneById(id);
    await commune.update(data);
    return commune;
  }

  /**
   * Supprimer une commune
   * @param {number} id - ID de la commune
   * @returns {boolean} Succès de la suppression
   */
  async deleteCommune(id) {
    const commune = await this.getCommuneById(id);
    await commune.destroy();
    return true;
  }
}

module.exports = new CommuneService();
