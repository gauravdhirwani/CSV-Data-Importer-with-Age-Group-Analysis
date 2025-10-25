const path = require('path');
require('dotenv').config();

module.exports = {
  CSV_PATH: process.env.CSV_PATH || path.join(__dirname, '..', 'users_sample.csv'),
  DB: {
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'csv_import',
    password: process.env.DB_PASSWORD || 'postgres',
    port: +process.env.DB_PORT || 5432,
  },
  BATCH_SIZE: +process.env.BATCH_SIZE || 500,
};
