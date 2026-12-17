import pg from 'pg';
import { config } from './config.js';

const { Pool } = pg;
// BIGINT (ids) como número de JS
pg.types.setTypeParser(20, (v) => Number(v));

export const pool = new Pool({
  connectionString: config.databaseUrl,
  // Render exige SSL desde fuera de su red; dentro de la red privada no hace falta.
  ssl: config.databaseSsl ? { rejectUnauthorized: false } : false,
  max: 10,
});

export const query = (text, params) => pool.query(text, params);

export async function tx(fn) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const out = await fn(client);
    await client.query('COMMIT');
    return out;
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}
