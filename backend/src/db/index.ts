import pg from 'pg';
import 'dotenv/config';
const { Pool } = pg;

export const pool = new Pool({
  host: process.env.db_HOST,
  port: Number(process.env.db_PORT ?? 5432),
  user: process.env.db_USER,
  password: process.env.db_PASSWORD,
  database: process.env.db_DATABASE,
});
