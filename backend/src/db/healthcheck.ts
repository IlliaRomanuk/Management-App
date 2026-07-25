import { pool } from './index';

export async function checkDbConnection() {
  try {
    await pool.query('SELECT 1');
    console.log('DB connected');
  } catch (err) {
    console.error('DB connection failed', err);
    process.exit(1);
  }
}
