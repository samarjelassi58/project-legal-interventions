const bcrypt = require('bcrypt');
const { Utilisateur } = require('../models');

/**
 * Service de gestion des utilisateurs
 */
class UtilisateurService {
  /**
   * Récupérer tous les utilisateurs (sans mot de passe)
   * @returns {Array} Liste des utilisateurs
   */
  async getAllUtilisateurs() {
    return await Utilisateur.findAll({
      attributes: ['id', 'nom', 'prenom', 'email', 'role', 'createdAt', 'updatedAt'],
      order: [['nom', 'ASC']]
    });
  }

  /**
   * Récupérer un utilisateur par ID (sans mot de passe)
   * @param {number} id - ID de l'utilisateur
   * @returns {Object} Utilisateur trouvé
   */
  async getUtilisateurById(id) {
    const utilisateur = await Utilisateur.findByPk(id, {
      attributes: ['id', 'nom', 'prenom', 'email', 'role', 'createdAt', 'updatedAt']
    });
    if (!utilisateur) {
      throw new Error('Utilisateur non trouvé');
    }
    return utilisateur;
  }

  /**
   * Créer un nouvel utilisateur
   * @param {Object} data - Données de l'utilisateur
   * @returns {Object} Utilisateur créé (sans mot de passe)
   */
  async createUtilisateur(data) {
    const { nom, prenom, email, motDePasse, role } = data;

    // Hasher le mot de passe
    const motDePasseHash = await bcrypt.hash(motDePasse, 10);

    // Créer l'utilisateur
    const utilisateur = await Utilisateur.create({
      nom,
      prenom,
      email,
      motDePasseHash,
      role
    });

    // Retourner sans le mot de passe
    return {
      id: utilisateur.id,
      nom: utilisateur.nom,
      prenom: utilisateur.prenom,
      email: utilisateur.email,
      role: utilisateur.role
    };
  }

  /**
   * Modifier un utilisateur
   * @param {number} id - ID de l'utilisateur
   * @param {Object} data - Nouvelles données
   * @returns {Object} Utilisateur modifié (sans mot de passe)
   */
  async updateUtilisateur(id, data) {
    const utilisateur = await Utilisateur.findByPk(id);
    if (!utilisateur) {
      throw new Error('Utilisateur non trouvé');
    }

    // Si le mot de passe est fourni, le hasher
    if (data.motDePasse) {
      utilisateur.motDePasseHash = await bcrypt.hash(data.motDePasse, 10);
    }

    // Mettre à jour les autres champs
    ['nom', 'prenom', 'email', 'role'].forEach(champ => {
      if (data[champ]) {
        utilisateur[champ] = data[champ];
      }
    });

    await utilisateur.save();

    // Retourner sans le mot de passe
    return {
      id: utilisateur.id,
      nom: utilisateur.nom,
      prenom: utilisateur.prenom,
      email: utilisateur.email,
      role: utilisateur.role
    };
  }

  /**
   * Supprimer un utilisateur
   * @param {number} id - ID de l'utilisateur
   * @returns {boolean} Succès de la suppression
   */
  async deleteUtilisateur(id) {
    const utilisateur = await Utilisateur.findByPk(id);
    if (!utilisateur) {
      throw new Error('Utilisateur non trouvé');
    }
    await utilisateur.destroy();
    return true;
  }
}

module.exports = new UtilisateurService();
