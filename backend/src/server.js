'use strict';

require('dotenv').config();
const { execSync } = require('child_process');
const path = require('path');
const app = require('./app');
const { sequelize, User } = require('./models');

const PORT = Number(process.env.PORT) || 5000;
const backendRoot = path.resolve(__dirname, '..');

async function prepareDatabase() {
  try {
    await sequelize.authenticate();
    console.log('[SHGAN] PostgreSQL database connection established.');

    if (process.env.AUTO_MIGRATE !== 'false') {
      console.log('[SHGAN] Running Sequelize migrations...');
      execSync('npx sequelize-cli db:migrate', {
        cwd: backendRoot,
        stdio: 'inherit',
      });

      const userCount = await User.count();
      if (userCount === 0) {
        console.log('[SHGAN] Empty database detected — running initial SHGAN seed...');
        execSync('npx sequelize-cli db:seed:all', {
          cwd: backendRoot,
          stdio: 'inherit',
        });
      }
    }
  } catch (err) {
    console.warn(
      '[SHGAN] Warning: PostgreSQL is not reachable yet or migration skipped:',
      err.message
    );
  }
}

async function startServer() {
  await prepareDatabase();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SHGAN] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
