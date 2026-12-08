import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

// Publicaciones guardadas del estudiante (solo aplica a estudiantes con sesión)
export default function useSaved(user) {
  const [saved, setSaved] = useState([]);
  const enabled = !!user && !user.es_tutor;
  useEffect(() => { if (enabled) api.saved().then(setSaved).catch(() => {}); else setSaved([]); }, [enabled, user?.id]);
  const ids = new Set(saved.map((p) => p.id));
  const toggle = async (post) => {
    try {
      if (ids.has(post.id)) { await api.unsave(post.id); setSaved(saved.filter((p) => p.id !== post.id)); }
      else { await api.save(post.id); setSaved([post, ...saved]); }
    } catch (x) { alert(x.message); }
  };
  return { saved, ids, toggle };
}
