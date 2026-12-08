import { useAuth } from '../context/AuthContext.jsx';
import usePosts from '../hooks/usePosts.js';
import useSaved from '../hooks/useSaved.js';
import { api } from '../services/api.js';
import PostCard from '../components/PostCard.jsx';
import PostForm from '../components/PostForm.jsx';
import SearchPanel from '../components/SearchPanel.jsx';
import AgendaPanel from '../components/AgendaPanel.jsx';

export default function Home() {
  const { user } = useAuth();
  const tutor = !!user?.es_tutor;
  const { posts, q, setQ, reload } = usePosts();
  const { ids, toggle } = useSaved(user);
  const run = (fn) => async (...a) => { try { await fn(...a); reload(); } catch (x) { alert(x.message); } };
  const remove = run((id) => api.deletePost(id));
  const book = run(async (_tutorId, aid) => { await api.book(aid); alert('Reserva enviada. El tutor debe confirmarla.'); });

  return (
    <main className={`home ${tutor ? 'is-tutor' : ''}`}>
      {!tutor && <SearchPanel q={q} setQ={setQ} total={posts.length} />}
      <section className="feed">
        {tutor && <PostForm onCreated={reload} />}
        {posts.length
          ? posts.map((p) => <PostCard key={p.id} post={p} user={user} saved={ids.has(p.id)} onSave={toggle} onDelete={remove} onBook={book} />)
          : <p className="empty">No hay publicaciones.</p>}
      </section>
      {tutor && <AgendaPanel />}
    </main>
  );
}
