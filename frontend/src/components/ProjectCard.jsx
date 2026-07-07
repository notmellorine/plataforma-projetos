// gera um "hash" curto determinístico a partir do id, só pro visual (não é criptográfico)
function shortHash(id) {
  const base = (id * 2654435761) % 4294967296;
  return base.toString(16).padStart(8, '0').slice(0, 7);
}

export default function ProjectCard({ project }) {
  const hash = shortHash(project.id);
  const statLines = Math.max(3, Math.round(project.descricao.length / 40));

  return (
    <article className="border border-border rounded-md bg-surface hover:bg-surface-hover transition-colors overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-border-muted">
        <span className="font-mono text-xs text-accent">#{hash}</span>
        <span className="font-mono text-xs text-ink-muted">
          {project.developer?.name ?? 'desconhecido'}
        </span>
        <span className="ml-auto font-mono text-xs text-ink-muted">
          +{statLines}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-mono font-semibold text-ink text-base mb-1.5">
          {project.titulo}
        </h3>
        <p className="text-sm text-ink-muted leading-relaxed mb-3">
          {project.descricao}
        </p>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center px-2 py-0.5 rounded border border-accent-dim/40 bg-accent/10 text-accent text-xs font-mono">
            {project.tecnologiaPrincipal}
          </span>
          {project.developer?.githubUrl && (
            <a
              href={project.developer.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-link hover:underline font-mono"
            >
              github ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
