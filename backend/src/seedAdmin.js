require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, Utilisateur } = require('./models');

async function seed() {
  await sequelize.sync();
  const pass = 'Admin123!';
  const hash = await bcrypt.hash(pass, 10);
  const [user, created] = await Utilisateur.findOrCreate({
    where: { email: 'admin@test.com' },
    defaults: { nom: 'Admin', prenom: 'System', email: 'admin@test.com', motDePasseHash: hash, role: 'admin' }
  });
  console.log('admin ready:', user.email);
  process.exit(0);
}
seed().catch(e => { console.error(e); process.exit(1); });