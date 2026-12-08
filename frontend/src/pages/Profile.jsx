import { useAuth } from '../context/AuthContext.jsx';
import MisTutorias from '../components/MisTutorias.jsx';
import Guardados from '../components/Guardados.jsx';
import TutorForm from '../components/TutorForm.jsx';

export default function Profile() {
  const { user, logout } = useAuth();
  return (
    <main className="profile">
      <header className="profile-head">
        <div><h2>{user.nombre}</h2><span className="muted">Matrícula {user.matricula}</span></div>
        <button className="btn" onClick={logout}>Cerrar sesión</button>
      </header>
      {user.es_tutor ? <TutorForm /> : (
        <div className="profile-grid">
          <section><MisTutorias /></section>
          <section><Guardados /></section>
        </div>
      )}
    </main>
  );
}
