import { hashString, normalizeView, type ViewState } from '@mdreano/ditto-core';
import { createStore, del, get, set, type UseStore } from 'idb-keyval';
import type { SampleId } from './samples';

export type SourceKind = 'file' | 'paste' | 'url' | 'sample';

export interface RecentEntry {
  id: string;
  kind: SourceKind;
  name: string;
  openedAt: number;
  rows: number;
  bytes?: number;
  format?: string;
  rootId?: string;
  url?: string;
  sample?: SampleId;
  /** False when the content was too large to keep: the file must be opened again. */
  stored: boolean;
}

const RECENTS = 'recents';
const MAX_RECENTS = 10;
/** Documents bigger than this are listed in recents but not kept. */
export const MAX_STORED_BYTES = 50 * 1024 * 1024;

let store: UseStore | null | undefined;

function db(): UseStore | null {
  if (store !== undefined) return store;
  try {
    store = typeof indexedDB === 'undefined' ? null : createStore('ditto', 'kv');
  } catch {
    store = null;
  }
  return store;
}

async function safe<T>(action: (store: UseStore) => Promise<T>, fallback: T): Promise<T> {
  const target = db();
  if (!target) return fallback;
  try {
    return await action(target);
  } catch {
    return fallback;
  }
}

export function recentId(kind: SourceKind, key: string): string {
  return `${kind}:${hashString(key).toString(36)}`;
}

export function listRecents(): Promise<RecentEntry[]> {
  return safe(
    async (s) =>
      ((await get<RecentEntry[]>(RECENTS, s)) ?? []).sort((a, b) => b.openedAt - a.openedAt),
    [],
  );
}

/** Adds (or moves to the top) an entry; keeps the content when given and small enough. */
export async function addRecent(
  entry: Omit<RecentEntry, 'stored'>,
  content?: Blob,
): Promise<RecentEntry[]> {
  return safe(async (s) => {
    const keep = Boolean(content && content.size <= MAX_STORED_BYTES);
    if (content && keep) await set(`content:${entry.id}`, content, s);
    const current = (await get<RecentEntry[]>(RECENTS, s)) ?? [];
    const previous = current.find((item) => item.id === entry.id);
    const stored =
      keep ||
      entry.kind === 'sample' ||
      entry.kind === 'url' ||
      Boolean(previous?.stored && !content);
    const next = [{ ...entry, stored }, ...current.filter((item) => item.id !== entry.id)];
    for (const dropped of next.slice(MAX_RECENTS)) await del(`content:${dropped.id}`, s);
    await set(RECENTS, next.slice(0, MAX_RECENTS), s);
    return next.slice(0, MAX_RECENTS);
  }, []);
}

/** Remembers the root picked for a recent document. */
export async function updateRecent(id: string, patch: Partial<RecentEntry>): Promise<void> {
  await safe(async (s) => {
    const current = (await get<RecentEntry[]>(RECENTS, s)) ?? [];
    await set(
      RECENTS,
      current.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      s,
    );
  }, undefined);
}

export async function removeRecent(id: string): Promise<RecentEntry[]> {
  return safe(async (s) => {
    const next = ((await get<RecentEntry[]>(RECENTS, s)) ?? []).filter((item) => item.id !== id);
    await del(`content:${id}`, s);
    await set(RECENTS, next, s);
    return next;
  }, []);
}

export function loadRecentContent(id: string): Promise<Blob | undefined> {
  return safe((s) => get<Blob>(`content:${id}`, s), undefined);
}

/* Views are remembered per document shape (schema fingerprint), so that a new export of the
   same API opens with the columns, filters and groups you used last time. */

export async function loadSavedView(fingerprint: string): Promise<ViewState | undefined> {
  const raw = await safe((s) => get<unknown>(`view:${fingerprint}`, s), undefined);
  return raw ? normalizeView(raw) : undefined;
}

export function saveView(fingerprint: string, view: ViewState): Promise<void> {
  return safe((s) => set(`view:${fingerprint}`, view, s), undefined);
}

export function forgetView(fingerprint: string): Promise<void> {
  return safe((s) => del(`view:${fingerprint}`, s), undefined);
}

/* Theme lives in localStorage so that index.html can apply it before the first paint. */

export type ThemeSetting = 'auto' | 'light' | 'dark';

export function loadTheme(): ThemeSetting {
  try {
    const value = localStorage.getItem('ditto:theme');
    return value === 'light' || value === 'dark' ? value : 'auto';
  } catch {
    return 'auto';
  }
}

export function storeTheme(theme: ThemeSetting): void {
  try {
    if (theme === 'auto') localStorage.removeItem('ditto:theme');
    else localStorage.setItem('ditto:theme', theme);
  } catch {
    // Private mode: the theme just won't be remembered.
  }
}
