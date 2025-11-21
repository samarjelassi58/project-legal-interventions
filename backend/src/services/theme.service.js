const { Theme } = require('../models');

/**
 * Service de gestion des thèmes
 */
class ThemeService {
  /**
   * Récupérer tous les thèmes
   * @returns {Array} Liste des thèmes
   */
  async getAllThemes() {
    return await Theme.findAll({ order: [['nom', 'ASC']] });
  }

  /**
   * Récupérer un thème par ID
   * @param {number} id - ID du thème
   * @returns {Object} Thème trouvé
   */
  async getThemeById(id) {
    const theme = await Theme.findByPk(id);
    if (!theme) {
      throw new Error('Thème non trouvé');
    }
    return theme;
  }

  /**
   * Créer un nouveau thème
   * @param {Object} data - Données du thème
   * @returns {Object} Thème créé
   */
  async createTheme(data) {
    const { nom } = data;
    return await Theme.create({ nom });
  }

  /**
   * Modifier un thème
   * @param {number} id - ID du thème
   * @param {Object} data - Nouvelles données
   * @returns {Object} Thème modifié
   */
  async updateTheme(id, data) {
    const theme = await this.getThemeById(id);
    await theme.update(data);
    return theme;
  }

  /**
   * Supprimer un thème
   * @param {number} id - ID du thème
   * @returns {boolean} Succès de la suppression
   */
  async deleteTheme(id) {
    const theme = await this.getThemeById(id);
    await theme.destroy();
    return true;
  }
}

module.exports = new ThemeService();
