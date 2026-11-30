import { UploadIcon } from './icons';

export function DropOverlay() {
  return (
    <div className="app-drop-overlay" aria-hidden="true">
      <div className="app-drop-overlay-inner">
        <UploadIcon width={32} height={32} />
        <div>Drop to open</div>
        <small>JSON, NDJSON / JSON Lines, or .gz</small>
      </div>
    </div>
  );
}
