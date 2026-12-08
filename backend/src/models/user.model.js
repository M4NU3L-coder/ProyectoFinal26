import { query } from '../config/db.js';
const COLS = 'id,matricula,nombre,foto,es_tutor';
export const findByMatricula = async (m) => (await query('SELECT * FROM users WHERE matricula=$1', [m])).rows[0];
export const findById = async (id) => (await query(`SELECT ${COLS} FROM users WHERE id=$1`, [id])).rows[0];
export const setTutor = async (id, v) =>
  (await query(`UPDATE users SET es_tutor=$2 WHERE id=$1 RETURNING ${COLS}`, [id, v])).rows[0];
// El nombre viene del padrón de la universidad y no se edita; ya no se usan fotos.
export const updateProfile = async (id, { celular }) =>
  (await query(`UPDATE users SET celular=CASE WHEN $2::text IS NULL THEN celular ELSE NULLIF($2,'') END
                WHERE id=$1 RETURNING ${COLS}`, [id, celular ?? null])).rows[0];
