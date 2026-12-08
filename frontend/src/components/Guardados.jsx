import { useAuth } from '../context/AuthContext.jsx';
import useSaved from '../hooks/useSaved.js';

export default function Guardados() {
  const { user } = useAuth();
  const { saved, toggle } = useSaved(user);
  return (
    <>
      <h3>Guardados</h3>
      {saved.length === 0 && <p className="muted">Aún no has guardado publicaciones.</p>}
      {saved.map((p) => (
        <div className="card cita-card" key={p.id}>
          <p className="row"><b>{p.materia}</b><button className="link danger" onClick={() => toggle(p)}>Quitar</button></p>
          <p className="muted">{p.tutor} · ★ {Number(p.calificacion).toFixed(1)}</p>
        </div>
      ))}
    </>
  );
}
