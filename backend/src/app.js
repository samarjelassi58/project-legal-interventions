const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// static uploads (accessible) - si tu veux, protège cette route
app.use('/uploads', express.static(path.resolve(process.env.UPLOAD_DIR || './uploads')));

// routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/communes', require('./routes/communes.routes'));
app.use('/api/themes', require('./routes/themes.routes'));
app.use('/api/utilisateurs', require('./routes/utilisateurs.routes'));
app.use('/api/interventions', require('./routes/interventions.routes'));

// dashboard stats (admin)
const dashboardController = require('./controllers/dashboard.controller');
const { authenticateJWT, authorizeRoles } = require('./middlewares/auth.middleware');

app.get('/api/dashboard/stats', authenticateJWT, authorizeRoles('admin'), dashboardController.getStats);

app.use(require('./middlewares/error.middleware'));
module.exports = app;