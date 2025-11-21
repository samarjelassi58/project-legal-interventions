const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Utilisateur } = require('../models');
require('dotenv').config();

/**
 * Service d'authentification
 */
class AuthService {
  /**
   * Authentifier un utilisateur
   * @param {string} email - Email de l'utilisateur
   * @param {string} motDePasse - Mot de passe en clair
   * @returns {Object} Token JWT et informations utilisateur
   */
  async login(email, motDePasse) {
    // Rechercher l'utilisateur
    const user = await Utilisateur.findOne({ where: { email } });
    if (!user) {
      throw new Error('Identifiants incorrects');
    }

    // Vérifier le mot de passe
    const match = await bcrypt.compare(motDePasse, user.motDePasseHash);
    if (!match) {
      throw new Error('Identifiants incorrects');
    }

    // Générer le token JWT
    const payload = { id: user.id, role: user.role, email: user.email };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    });

    return {
      token,
      user: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role
      }
    };
  }
}

module.exports = new AuthService();
