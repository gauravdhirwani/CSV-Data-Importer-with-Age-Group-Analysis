const { Pool } = require('pg');
const { DB } = require('./config');
const pool = new Pool(DB);

async function insertUsersBatch(rows) {
  // rows: array of objects { name, age, address, additional_info }
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const insertText = `
      INSERT INTO public.users ("name", age, address, additional_info)
      VALUES ($1, $2, $3::jsonb, $4::jsonb)
      RETURNING id;
    `;
    for (const r of rows) {
      const vals = [r.name, r.age, JSON.stringify(r.address || null), JSON.stringify(r.additional_info || null)];
      await client.query(insertText, vals);
    }
    await client.query('COMMIT');
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}

async function close() { await pool.end(); }

module.exports = { insertUsersBatch, close };
