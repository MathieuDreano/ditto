import type { RootCandidate } from '@mdreano/ditto-core';
import type { ReactNode } from 'react';
import { formatBytes, pickerRoots, rootLabel } from '../data';
import type { ThemeSetting } from '../storage';
import { AutoThemeIcon, CloseIcon, GitHubIcon, Logo, MoonIcon, SunIcon } from './icons';

export const REPOSITORY_URL = 'https://github.com/MathieuDreano/ditto';

const THEME_NEXT: Record<ThemeSetting, ThemeSetting> = {
  auto: 'light',
  light: 'dark',
  dark: 'auto',
};
const THEME_LABEL: Record<ThemeSetting, string> = {
  auto: 'Theme: system',
  light: 'Theme: light',
  dark: 'Theme: dark',
};
const THEME_ICON = { auto: AutoThemeIcon, light: SunIcon, dark: MoonIcon } as const;

export interface DocumentInfo {
  name: string;
  rows: number;
  bytes?: number;
  format: string;
  roots: RootCandidate[];
  rootId: string;
}

export function AppHeader({
  document,
  theme,
  onTheme,
  onHome,
  onRoot,
  onClose,
  actions,
}: {
  document?: DocumentInfo;
  theme: ThemeSetting;
  onTheme: (theme: ThemeSetting) => void;
  onHome: () => void;
  onRoot?: (rootId: string) => void;
  onClose?: () => void;
  actions?: ReactNode;
}) {
  const ThemeIcon = THEME_ICON[theme];
  const roots = document ? pickerRoots(document.roots) : [];
  return (
    <header className="app-header">
      <button type="button" className="app-brand" onClick={onHome} title="Home">
        <Logo />
        <span>Ditto</span>
      </button>

      {document && (
        <div className="app-doc">
          <span className="app-doc-name" title={document.name}>
            {document.name}
          </span>
          <span className="app-doc-meta">
            {document.rows.toLocaleString('en')} {document.rows === 1 ? 'row' : 'rows'}
            {document.bytes ? ` · ${formatBytes(document.bytes)}` : ''}
            {document.format === 'ndjson' ? ' · NDJSON' : ''}
          </span>
          {roots.length > 1 && onRoot && (
            <label className="app-root">
              <span>Rows from</span>
              <select
                value={document.rootId}
                onChange={(event) => onRoot(event.target.value)}
                aria-label="Rows from"
              >
                {roots.map((root) => (
                  <option key={root.id} value={root.id}>
                    {rootLabel(root)}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      )}

      <div className="app-header-end">
        {actions}
        <button
          type="button"
          className="app-icon-button"
          onClick={() => onTheme(THEME_NEXT[theme])}
          title={THEME_LABEL[theme]}
          aria-label={THEME_LABEL[theme]}
        >
          <ThemeIcon />
        </button>
        <a
          className="app-icon-button"
          href={REPOSITORY_URL}
          target="_blank"
          rel="noreferrer"
          title="Source on GitHub"
          aria-label="Source on GitHub"
        >
          <GitHubIcon />
        </a>
        {onClose && (
          <button
            type="button"
            className="app-icon-button"
            onClick={onClose}
            title="Close document"
            aria-label="Close document"
          >
            <CloseIcon />
          </button>
        )}
      </div>
    </header>
  );
}
