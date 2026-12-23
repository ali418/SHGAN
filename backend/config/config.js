require('dotenv').config();

const common = {
  dialect: 'postgres',
  logging: false,
  define: {
    underscored: true,
    timestamps: true,
  },
};

function shouldUseSsl() {
  if (process.env.DB_SSL === 'true') return true;
  if (process.env.DB_SSL === 'false') return false;

  const url = process.env.DATABASE_URL || '';
  const host = process.env.DB_HOST || '';

  // Railway private internal networking (*.railway.internal) and local Postgres do NOT use SSL
  if (
    url.includes('.railway.internal') ||
    url.includes('localhost') ||
    url.includes('127.0.0.1') ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.railway.internal')
  ) {
    return false;
  }

  // External cloud Postgres URLs (e.g. Railway public proxy *.rlwy.net) typically require SSL
  if (url.includes('sslmode=require') || url.includes('.rlwy.net')) {
    return true;
  }

  return false;
}

const sslOptions = shouldUseSsl()
  ? {
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      },
    }
  : {};

const buildConfig = (defaultDbName) => {
  if (process.env.DATABASE_URL) {
    return {
      use_env_variable: 'DATABASE_URL',
      ...common,
      ...sslOptions,
    };
  }
  return {
    username: process.env.DB_USER || process.env.PGUSER || 'postgres',
    password: process.env.DB_PASSWORD || process.env.PGPASSWORD || 'postgres',
    database: process.env.DB_NAME || process.env.PGDATABASE || defaultDbName,
    host: process.env.DB_HOST || process.env.PGHOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || process.env.PGPORT) || 5432,
    ...common,
    ...sslOptions,
  };
};

module.exports = {
  development: buildConfig('shgan_db'),
  test: buildConfig('shgan_test_db'),
  production: buildConfig('shgan_db'),
};
