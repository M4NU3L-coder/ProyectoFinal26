import { Router } from 'express';
import wrap from '../middleware/wrap.js';
import { auth } from '../middleware/auth.js';
import * as c from '../controllers/saved.controller.js';
const r = Router();
r.get('/', auth, wrap(c.list));                  // publicaciones guardadas del estudiante
r.post('/:postId', auth, wrap(c.add));
r.delete('/:postId', auth, wrap(c.remove));
export default r;
