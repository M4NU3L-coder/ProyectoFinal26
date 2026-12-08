import { useState } from 'react';

export default function PostCard({ post, user, saved, onSave, onDelete, onBook }) {
  const [slot, setSlot] = useState('');
  const student = user && !user.es_tutor;
  return (
    <article className="card">
      <div className="card-head">
        <span className="tag">{post.materia}</span>
        {student && <button className="link" onClick={() => onSave(post)}>{saved ? '★ Guardado' : '☆ Guardar'}</button>}
        {user?.es_tutor && user.id === post.tutor_id && <button className="link danger" onClick={() => onDelete(post.id)}>Eliminar</button>}
      </div>
      <h3 className="card-title">{post.tutor}</h3>
      <p className="meta">★ {Number(post.calificacion).toFixed(1)} · {new Date(post.created_at).toLocaleString('es-BO', { dateStyle: 'medium', timeStyle: 'short' })}</p>
      <p>{post.descripcion}</p>
      {student && post.horarios.length > 0 && (
        <div className="book">
          <select value={slot} onChange={(e) => setSlot(e.target.value)}>
            <option value="">Elige un horario</option>
            {post.horarios.map((h) => <option key={h.id} value={h.id}>{h.dia} {h.inicio}–{h.fin}</option>)}
          </select>
          <button className="btn small" disabled={!slot} onClick={() => onBook(post.tutor_id, slot)}>Reservar</button>
        </div>
      )}
    </article>
  );
}
