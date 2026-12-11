require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, User } = require('../models');
(async () => {
  try {
    await sequelize.authenticate();
    const email = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
    const password = process.env.ADMIN_PASSWORD || '';
    if (!email || !password || password.length < 12) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters) in .env first.');
    const [user, created] = await User.findOrCreate({ where: { email }, defaults: { firstName: process.env.ADMIN_NAME || 'Sports', lastName: 'Admin', password: await bcrypt.hash(password, 12), role: 'admin' } });
    if (!created) throw new Error('An account with this email already exists.');
    console.log(`Admin account created: ${user.email}`);
  } catch (error) { console.error(error.message); process.exitCode = 1; }
  finally { await sequelize.close(); }
})();
