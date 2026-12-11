require('dotenv').config();
const { sequelize } = require('../models');
(async () => {
  try { await sequelize.authenticate(); await sequelize.sync(); console.log('Database tables are ready.'); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
  finally { await sequelize.close(); }
})();
