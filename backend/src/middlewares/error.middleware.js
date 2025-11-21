function errorHandler(err, req, res, next) {
  console.error(err);
  if (process.env.NODE_ENV === 'production') {
    return res.status(500).json({ message: 'Erreur serveur. Contactez l\'administrateur.' });
  } else {
    return res.status(500).json({ message: err.message, stack: err.stack });
  }
}

module.exports = errorHandler;