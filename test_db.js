const { Pool } = require('pg');

const pool = new Pool({
  user: 'csv_user',
  host: 'localhost',
  database: 'csv_import',
  password: 'csv_pass',
  port: 5432,
});

(async () => {
  try {
    const res = await pool.query('SELECT NOW()');
    console.log('Connected ✅', res.rows);
  } catch (err) {
    console.error('Error ❌', err);
  } finally {
    await pool.end();
  }
})();
