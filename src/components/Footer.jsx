import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { profile, githubSyncedAt } = portfolioData;
  const syncDate = githubSyncedAt ? new Date(githubSyncedAt).toISOString().slice(0, 10) : null;

  return (
    <footer className="section-rule py-8">
      <div className="container-console flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
        <div style={{ color: 'var(--text-muted)' }}>
          <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
            {profile.name}
          </span>{' '}
          · {profile.location.short} ({profile.location.tzLabel})
        </div>

        <div className="font-mono-telemetry flex flex-wrap items-center gap-4 text-[11px]" style={{ color: 'var(--text-muted)' }}>
          {syncDate && <span>Synced {syncDate}</span>}
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            GitHub
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
            style={{ color: 'var(--text-secondary)' }}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
