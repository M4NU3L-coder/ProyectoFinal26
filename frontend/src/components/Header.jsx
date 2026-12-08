import { useAuth } from '../context/AuthContext.jsx';

// Barra lateral fija (escritorio) / barra superior (celular): logo, acceso y "Ser tutor"
export default function Header({ setPage }) {
  const { user, toggleTutor, setLoginOpen } = useAuth();
  return (
    <aside className="rail">
      <div>
        <button className="logo" onClick={() => setPage('home')}>TUTORSTUDENT</button>
        <p className="tagline muted">Bolsa de tutorías entre estudiantes</p>
      </div>
      <nav>
        {user ? (
          <button className="nav-link" onClick={() => setPage('profile')}>Perfil</button>
        ) : (
          <button className="nav-link" onClick={() => setLoginOpen(true)}>Login</button>
        )}
        <button className="btn" onClick={toggleTutor}>{user?.es_tutor ? 'Modo estudiante' : 'Ser tutor'}</button>
      </nav>
    </aside>
  );
}
