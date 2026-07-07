import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const [githubUrl, setGithubUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/login', { githubUrl });
      login(response.data.dev, response.data.token);
      navigate('/');
    } catch (err) {
      if (err.response?.status === 404) {
        setError('Desenvolvedor não encontrado. Confira a URL do GitHub.');
      } else {
        setError('Não foi possível entrar. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 scanlines">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <span className="text-accent font-mono text-2xl">&gt;_</span>
          <span className="font-mono font-semibold text-ink text-xl tracking-tight">devhub</span>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-border rounded-md bg-surface p-6"
        >
          <label htmlFor="githubUrl" className="block font-mono text-xs text-ink-muted mb-2">
            $ url do seu github
          </label>
          <input
            id="githubUrl"
            type="text"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="https://github.com/seu-usuario"
            required
            className="w-full bg-canvas border border-border rounded px-3 py-2 text-sm text-ink font-mono placeholder:text-ink-muted/50 focus:outline-none focus:border-accent transition-colors"
          />

          {error && (
            <p className="mt-3 text-sm text-danger font-mono">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full bg-accent hover:bg-accent-dim disabled:opacity-50 text-canvas font-mono font-semibold text-sm rounded px-4 py-2.5 transition-colors"
          >
            {loading ? 'entrando...' : 'entrar'}
          </button>
        </form>

        <p className="text-center text-xs text-ink-muted mt-4 font-mono">
          seu perfil precisa já existir no banco de dados
        </p>
      </div>
    </div>
  );
}
