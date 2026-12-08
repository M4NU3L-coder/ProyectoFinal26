import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export default function TutorForm() {
  const [p, setP] = useState(null);
  const [mat, setMat] = useState('');
  const [msg, setMsg] = useState('');
  useEffect(() => { api.profile().then((d) => { setP(d); setMat(d.materias.join(', ')); }); }, []);
  if (!p) return null;

  const upd = (k, v) => setP({ ...p, [k]: v });
  const setH = (i, k, v) => upd('horarios', p.horarios.map((h, j) => (j === i ? { ...h, [k]: v } : h)));
  const save = async () => {
    try {
      const r = await api.saveProfile({ celular: p.celular || '', materias: mat.split(',').map((s) => s.trim()).filter(Boolean), horarios: p.horarios });
      setP(r); setMat(r.materias.join(', ')); setMsg('Perfil guardado');
    } catch (x) { setMsg(x.message); }
  };

  return (
    <>
      <div className="profile-grid">
        <section className="card">
          <h3>Mis datos de tutor</h3>
          <p className="muted">Calificación: ★ {Number(p.calificacion).toFixed(1)}</p>
          <label className="field">Número de celular (para que te contacten)</label>
          <input type="tel" value={p.celular || ''} onChange={(e) => upd('celular', e.target.value)} placeholder="70000000" />
          <label className="field">Materias que enseño</label>
          <input value={mat} onChange={(e) => setMat(e.target.value)} placeholder="Cálculo 1, Física 2" />
        </section>
        <section className="card">
          <h3>Mi agenda (horarios disponibles)</h3>
          {p.horarios.map((h, i) => (
            <div className="hrow" key={h.id || i}>
              <select value={h.dia} onChange={(e) => setH(i, 'dia', e.target.value)}>{DIAS.map((d) => <option key={d}>{d}</option>)}</select>
              <input type="time" value={h.inicio} onChange={(e) => setH(i, 'inicio', e.target.value)} />
              <input type="time" value={h.fin} onChange={(e) => setH(i, 'fin', e.target.value)} />
              <button className="link danger" onClick={() => upd('horarios', p.horarios.filter((_, j) => j !== i))}>Quitar</button>
            </div>
          ))}
          <button className="link" onClick={() => upd('horarios', [...p.horarios, { dia: 'Lunes', inicio: '08:00', fin: '09:00' }])}>+ Agregar horario</button>
        </section>
      </div>
      <div className="actions"><button className="btn" onClick={save}>Guardar cambios</button><span className="muted">{msg}</span></div>
    </>
  );
}
