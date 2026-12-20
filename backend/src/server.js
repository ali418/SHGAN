'use strict';

require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('[SHGAN] PostgreSQL database connection established.');
  } catch (err) {
    console.warn(
      '[SHGAN] Warning: PostgreSQL is not reachable yet. Check DATABASE_URL / DB_* environment variables.',
      err.message
    );
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SHGAN] Backend API running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
