import { query } from '../config/db.js';
export const add = (userId, postId) =>
  query('INSERT INTO saved_posts(user_id,post_id) VALUES($1,$2) ON CONFLICT DO NOTHING', [userId, postId]);
export const remove = (userId, postId) =>
  query('DELETE FROM saved_posts WHERE user_id=$1 AND post_id=$2', [userId, postId]);
