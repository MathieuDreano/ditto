import { DEFAULT_OPTIONS, normalizeView, type ViewState } from './view';

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(text: string): Uint8Array {
  const base64 = text.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(base64 + '='.repeat((4 - (base64.length % 4)) % 4));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

/** Removes default values to keep shared URLs short. */
export function compactView(view: ViewState): Record<string, unknown> {
  const out: Record<string, unknown> = { v: view.version };
  if (view.columns.length) {
    out.columns = view.columns.map((spec) => {
      const extra = Object.keys(spec).filter((key) => key !== 'id' && key !== 'path');
      if (extra.length === 0) return spec.id;
      const { id, path: _path, ...rest } = spec;
      return { path: id, ...rest };
    });
  }
  if (view.filters.length) out.filters = view.filters;
  if (view.sort.length) out.sort = view.sort;
  if (view.groupBy.length) out.groupBy = view.groupBy;
  if (Object.keys(view.aggregates).length) out.aggregates = view.aggregates;
  if (view.unwind.length) out.unwind = view.unwind;
  if (view.search) out.search = view.search;
  if (Object.keys(view.hints).length) out.hints = view.hints;
  const options: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(view.options)) {
    if (DEFAULT_OPTIONS[key as keyof typeof DEFAULT_OPTIONS] !== value) options[key] = value;
  }
  if (Object.keys(options).length) out.options = options;
  return out;
}

/** Encodes a view as a URL-safe string (base64url of a compact JSON). */
export function encodeView(view: ViewState): string {
  return toBase64Url(new TextEncoder().encode(JSON.stringify(compactView(view))));
}

/** Decodes a string produced by `encodeView`. Invalid input gives an empty view. */
export function decodeView(text: string): ViewState {
  try {
    return normalizeView(JSON.parse(new TextDecoder().decode(fromBase64Url(text))));
  } catch {
    return normalizeView(null);
  }
}
