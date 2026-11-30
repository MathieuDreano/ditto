import { formatBytes } from '../data';
import type { Progress } from '../loader';

const PHASES = { reading: 'Reading', parsing: 'Parsing', analyzing: 'Analyzing fields' } as const;

export function Loading({
  name,
  progress,
  onCancel,
}: {
  name: string;
  progress: Progress | null;
  onCancel: () => void;
}) {
  const phase = progress?.phase ?? 'reading';
  const ratio =
    phase === 'reading' && progress?.total
      ? Math.min(1, (progress.loaded ?? 0) / progress.total)
      : undefined;
  return (
    <div className="app-overlay" role="dialog" aria-modal="true" aria-label="Loading">
      <div className="app-card app-loading">
        <div className="app-loading-title">
          {PHASES[phase]} <strong>{name}</strong>…
        </div>
        <div className="app-progress" data-indeterminate={ratio === undefined || undefined}>
          <div
            className="app-progress-bar"
            style={ratio === undefined ? undefined : { width: `${ratio * 100}%` }}
          />
        </div>
        <div className="app-loading-meta">
          <span>
            {phase === 'reading' && progress?.loaded
              ? `${formatBytes(progress.loaded)}${progress.total ? ` of ${formatBytes(progress.total)}` : ''}`
              : phase === 'reading'
                ? 'Starting…'
                : 'Large documents can take a few seconds.'}
          </span>
          <button type="button" className="app-button is-quiet" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
