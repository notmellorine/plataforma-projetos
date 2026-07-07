import { useState } from 'react';
import api from '../api.js';

export default function NewProjectForm({ onCreated, onClose }) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [tecnologiaPrincipal, setTecnologiaPrincipal] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/projetos', {
        titulo,
        descricao,
        tecnologiaPrincipal,
      });
      onCreated(response.data);
      setTitulo('');
      setDescricao('');
      setTecnologiaPrincipal('');
    } catch (err) {
      setError(err.response?.data?.error ?? 'Erro ao cadastrar o projeto.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border border-border rounded-md bg-surface p-5 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-mono text-sm text-ink-muted">$ novo projeto</h2>
        <button
          onClick={onClose}
          className="text-ink-muted hover:text-ink text-sm font-mono"
        >
          fechar
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block font-mono text-xs text-ink-muted mb-1">título</label>
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
            className="w-full bg-canvas border border-border rounded px-3 py-2 text-sm text-ink focus:outline-none focus:border-accent transition-colors"
          />
        </div>

        <div>
          <label className="block font-mono text-xs text-ink-muted mb-1">descrição</label>
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
            rows={3}
            className="w-full bg-canvas border border-border rounded px-3 py-2 text-sm text-ink focus:outline-none focus:border-accent transition-colors resize-none"
          />
        </div>

        <div>
          <label className="block font-mono text-xs text-ink-muted mb-1">tecnologia principal</label>
          <input
            type="text"
            value={tecnologiaPrincipal}
            onChange={(e) => setTecnologiaPrincipal(e.target.value)}
            placeholder="React, Node.js, Python..."
            required
            className="w-full bg-canvas border border-border rounded px-3 py-2 text-sm text-ink focus:outline-none focus:border-accent transition-colors"
          />
        </div>

        {error && <p className="text-sm text-danger font-mono">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-accent hover:bg-accent-dim disabled:opacity-50 text-canvas font-mono font-semibold text-sm rounded px-4 py-2.5 transition-colors"
        >
          {loading ? 'cadastrando...' : 'cadastrar projeto'}
        </button>
      </form>
    </div>
  );
}
