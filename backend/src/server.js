'use strict';

require('dotenv').config();
const { execSync } = require('child_process');
const path = require('path');
const app = require('./app');
const { sequelize, User } = require('./models');

const PORT = Number(process.env.PORT) || 5000;
const backendRoot = path.resolve(__dirname, '..');

async function prepareDatabase() {
  const hasDbConfig = Boolean(process.env.DATABASE_URL || process.env.PGHOST || process.env.DB_HOST);
  console.log(
    `[SHGAN] Startup env: NODE_ENV=${process.env.NODE_ENV || 'development'}, DATABASE_URL=${
      process.env.DATABASE_URL ? 'set' : 'not-set'
    }, DB_SSL=${process.env.DB_SSL || 'auto'}`
  );

  if (!hasDbConfig) {
    console.warn('[SHGAN] No PostgreSQL configuration found. Skipping migrations.');
    return;
  }

  try {
    await sequelize.authenticate();
    console.log('[SHGAN] PostgreSQL database connection established.');

    if (process.env.AUTO_MIGRATE !== 'false') {
      console.log('[SHGAN] Running Sequelize migrations...');
      execSync('npm run db:migrate', {
        cwd: backendRoot,
        stdio: 'inherit',
        env: process.env,
      });
      console.log('[SHGAN] Sequelize migrations completed successfully.');

      const userCount = await User.count();
      if (userCount === 0) {
        console.log('[SHGAN] Empty database detected — running initial SHGAN seed...');
        execSync('npm run db:seed', {
          cwd: backendRoot,
          stdio: 'inherit',
          env: process.env,
        });
        console.log('[SHGAN] Initial seed completed.');
      }
    }
  } catch (err) {
    console.error('[SHGAN] Database initialization error:', err.message);
    if (err.stack) console.error(err.stack);
  }
}

async function startServer() {
  await prepareDatabase();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SHGAN] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
