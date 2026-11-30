import type { DragEvent } from 'react';

export const DND_MIME = 'application/x-ditto-column';

export interface DragPayload {
  kind: 'column' | 'group';
  path: string[];
  id: string;
}

// dataTransfer content is not readable during dragover: keep the payload aside.
let current: DragPayload | null = null;

export function startDrag(event: DragEvent, payload: DragPayload) {
  current = payload;
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData(DND_MIME, JSON.stringify(payload));
  event.dataTransfer.setData('text/plain', payload.id);
}

export function endDrag() {
  current = null;
}

export function isDittoDrag(event: DragEvent): boolean {
  return Array.from(event.dataTransfer.types).includes(DND_MIME);
}

export function dragPayload(event?: DragEvent): DragPayload | null {
  if (current) return current;
  if (!event) return null;
  try {
    return JSON.parse(event.dataTransfer.getData(DND_MIME)) as DragPayload;
  } catch {
    return null;
  }
}
