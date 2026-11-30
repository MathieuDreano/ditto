import { useEffect } from 'react';
import { CloseIcon } from './icons';

export interface ToastMessage {
  id: number;
  text: string;
  action?: { label: string; run: () => void };
  tone?: 'info' | 'success' | 'error';
}

export function Toast({ toast, onClose }: { toast: ToastMessage | null; onClose: () => void }) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onClose, toast.action ? 9000 : 5000);
    return () => window.clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;
  return (
    <div
      className={`app-toast is-${toast.tone ?? 'info'}`}
      role="status"
      aria-live="polite"
      key={toast.id}
    >
      <span>{toast.text}</span>
      {toast.action && (
        <button
          type="button"
          className="app-toast-action"
          onClick={() => {
            toast.action?.run();
            onClose();
          }}
        >
          {toast.action.label}
        </button>
      )}
      <button type="button" className="app-icon-button" aria-label="Dismiss" onClick={onClose}>
        <CloseIcon />
      </button>
    </div>
  );
}
