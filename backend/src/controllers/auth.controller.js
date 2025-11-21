const authService = require('../services/auth.service');

/**
 * Connexion utilisateur
 * @route POST /api/auth/login
 */
exports.login = async (req, res, next) => {
  try {
    const { email, motDePasse } = req.body;
    const result = await authService.login(email, motDePasse);
    res.json(result);
  } catch (err) {
    if (err.message === 'Identifiants incorrects') {
      return res.status(401).json({ message: err.message });
    }
    next(err);
  }
};
