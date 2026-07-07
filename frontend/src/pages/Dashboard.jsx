import { useEffect, useState } from 'react';
import api from '../api.js';
import Navbar from '../components/Navbar.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import NewProjectForm from '../components/NewProjectForm.jsx';

export default function Dashboard() {
  const [projetos, setProjetos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadProjetos();
  }, []);

  async function loadProjetos() {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/projetos');
      setProjetos(response.data);
    } catch (err) {
      setError('Não foi possível carregar os projetos.');
    } finally {
      setLoading(false);
    }
  }

  function handleCreated(novoProjeto) {
    setProjetos((prev) => [novoProjeto, ...prev]);
    setShowForm(false);
  }

  return (
    <div className="min-h-screen scanlines">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-mono text-xl text-ink font-semibold">projetos</h1>
            <p className="text-sm text-ink-muted mt-1">
              {projetos.length} {projetos.length === 1 ? 'projeto cadastrado' : 'projetos cadastrados'}
            </p>
          </div>

          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="bg-accent hover:bg-accent-dim text-canvas font-mono font-semibold text-sm rounded px-4 py-2 transition-colors"
            >
              + novo projeto
            </button>
          )}
        </div>

        {showForm && (
          <NewProjectForm onCreated={handleCreated} onClose={() => setShowForm(false)} />
        )}

        {loading && (
          <p className="text-ink-muted font-mono text-sm">carregando...</p>
        )}

        {error && (
          <p className="text-danger font-mono text-sm">{error}</p>
        )}

        {!loading && !error && projetos.length === 0 && (
          <div className="border border-dashed border-border rounded-md p-10 text-center">
            <p className="text-ink-muted font-mono text-sm">
              nenhum projeto por aqui ainda. cadastre o primeiro.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projetos.map((projeto) => (
            <ProjectCard key={projeto.id} project={projeto} />
          ))}
        </div>
      </main>
    </div>
  );
}
