import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { dev, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="border-b border-border-muted bg-canvas/95 backdrop-blur sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-accent font-mono text-lg">&gt;_</span>
          <span className="font-mono font-semibold text-ink tracking-tight">devhub</span>
        </div>

        {isAuthenticated && (
          <div className="flex items-center gap-4">
            <span className="text-sm text-ink-muted font-mono hidden sm:inline">
              {dev.name}
            </span>
            <button
              onClick={handleLogout}
              className="text-sm text-ink-muted hover:text-danger transition-colors font-mono"
            >
              sair
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
