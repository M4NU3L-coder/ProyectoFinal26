// Barra de búsqueda fija en la parte superior del contenido (en celular queda compacta)
export default function SearchPanel({ q, setQ, total }) {
  return (
    <div className="searchbar">
      <div className="searchbar-text">
        <h2>Encuentra tu tutor</h2>
        <p className="muted">Busca por materia y reserva una tutoría.</p>
      </div>
      <div className="searchbar-input">
        <input type="search" aria-label="Buscar por materia" placeholder="Buscar materia… (ej. Cálculo)" value={q} onChange={(e) => setQ(e.target.value)} />
        <span className="muted count">{total} {total === 1 ? 'publicación' : 'publicaciones'}</span>
      </div>
    </div>
  );
}
