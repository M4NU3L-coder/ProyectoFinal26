import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error('Falta DATABASE_URL en backend/.env');
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Supabase exige conexiones cifradas. Usa la cadena de conexión
  // copiada desde el panel Connect de Supabase.
  ssl: { rejectUnauthorized: false },
  max: Number(process.env.DB_POOL_MAX || 5),
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
});

pool.on('error', (error) => {
  console.error('Error inesperado en el pool PostgreSQL:', error);
});

export const query = (text, params) => pool.query(text, params);
