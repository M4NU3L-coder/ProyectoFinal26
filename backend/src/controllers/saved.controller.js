import * as Post from '../models/post.model.js';
import * as Saved from '../models/saved.model.js';

export const list = async (req, res) => res.json(await Post.list(null, req.user.id));
export const add = async (req, res) => { await Saved.add(req.user.id, req.params.postId); res.status(201).json({ ok: true }); };
export const remove = async (req, res) => { await Saved.remove(req.user.id, req.params.postId); res.json({ ok: true }); };
