import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { CommandPalette } from './components/CommandPalette';
import { FieldPanel } from './components/FieldPanel';
import { FilterBar } from './components/FilterBar';
import { FilterEditor } from './components/FilterEditor';
import { Grid, type GridProps } from './components/Grid';
import { Inspector } from './components/Inspector';
import { StatusBar } from './components/StatusBar';
import { Toolbar } from './components/Toolbar';
import { DittoContext, PortalContext, useDittoContext } from './context';
import { useDitto, type DittoController, type UseDittoOptions } from './useDitto';
import { cx, isTextInput } from './utils';

export type DittoTheme = 'light' | 'dark' | 'auto';

export interface DittoLayoutProps extends GridProps {
  /** Height of the component (CSS value). Defaults to `100%` of its container. */
  height?: CSSProperties['height'];
  className?: string;
  style?: CSSProperties;
  /** `auto` follows the operating system. */
  theme?: DittoTheme;
  /** Extra content at the start / end of the toolbar. */
  toolbarStart?: ReactNode;
  toolbarEnd?: ReactNode;
  /** Base name of exported files. */
  exportName?: string;
  /** Listen to shortcuts (⌘K, ⌘Z, /) on the whole page rather than only when focus is inside the table. */
  globalShortcuts?: boolean;
  /** Hide parts of the UI. */
  hideToolbar?: boolean;
  hideFilterBar?: boolean;
  hideStatusBar?: boolean;
}

export interface DittoTableProps extends UseDittoOptions, DittoLayoutProps {}

/** Makes a controller from `useDitto` available to Ditto components. */
export function DittoProvider({
  controller,
  children,
}: {
  controller: DittoController;
  children: ReactNode;
}) {
  return <DittoContext.Provider value={controller}>{children}</DittoContext.Provider>;
}

/** Explore any list of JSON objects as a table: pick fields, filter, group, split arrays, compare rows. */
export function DittoTable(props: DittoTableProps) {
  const { data, schema, view, defaultView, onViewChange, storageKey, maxColumns, ...layout } =
    props;
  const controller = useDitto({
    data,
    schema,
    view,
    defaultView,
    onViewChange,
    storageKey,
    maxColumns,
  });
  return (
    <DittoProvider controller={controller}>
      <DittoLayout {...layout} />
    </DittoProvider>
  );
}

const PANEL_LIMITS = { fields: [200, 520], inspector: [260, 900] } as const;
/** Below this width (see the `@container ditto` rule in styles.css) panels become drawers over the grid. */
const DRAWER_WIDTH = 820;

/** The standard Ditto UI. Render it inside a `DittoProvider`. */
export function DittoLayout({
  height = '100%',
  className,
  style,
  theme = 'auto',
  toolbarStart,
  toolbarEnd,
  exportName,
  globalShortcuts = false,
  hideToolbar,
  hideFilterBar,
  hideStatusBar,
  onRowClick,
  renderCell,
}: DittoLayoutProps) {
  const d = useDittoContext();
  const rootRef = useRef<HTMLDivElement>(null);
  const [portal, setPortal] = useState<HTMLDivElement | null>(null);
  const [widths, setWidths] = useState({ fields: 270, inspector: 400 });

  // A drawer would hide the data, so narrow containers start with the fields panel closed.
  useLayoutEffect(() => {
    const width = rootRef.current?.getBoundingClientRect().width ?? 0;
    if (width > 0 && width <= DRAWER_WIDTH) d.setPanels({ fields: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on mount
  }, []);

  const onKey = useCallback(
    (event: KeyboardEvent | ReactKeyboardEvent) => {
      const mod = event.metaKey || event.ctrlKey;
      const key = event.key.toLowerCase();
      if (mod && key === 'k') {
        event.preventDefault();
        d.setPaletteOpen(!d.paletteOpen);
        return;
      }
      if (isTextInput(event.target)) return;
      if (mod && key === 'z') {
        event.preventDefault();
        if (event.shiftKey) d.redo();
        else d.undo();
      } else if (mod && key === 'y') {
        event.preventDefault();
        d.redo();
      } else if ((key === '/' && !mod) || (mod && key === 'f' && !globalShortcuts)) {
        const input = rootRef.current?.querySelector<HTMLInputElement>('[data-ditto-search]');
        if (input) {
          event.preventDefault();
          input.focus();
          input.select();
        }
      } else if (key === 'escape' && d.selection.size > 0) {
        d.setSelection([]);
      }
    },
    [d, globalShortcuts],
  );

  useEffect(() => {
    if (!globalShortcuts) return;
    const listener = (event: KeyboardEvent) => onKey(event);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [globalShortcuts, onKey]);

  const startResize =
    (panel: 'fields' | 'inspector') => (event: ReactPointerEvent<HTMLDivElement>) => {
      event.preventDefault();
      const target = event.currentTarget;
      target.setPointerCapture(event.pointerId);
      const startX = event.clientX;
      const startWidth = widths[panel];
      const [min, max] = PANEL_LIMITS[panel];
      const move = (e: PointerEvent) => {
        const delta = panel === 'fields' ? e.clientX - startX : startX - e.clientX;
        setWidths((w) => ({ ...w, [panel]: Math.min(max, Math.max(min, startWidth + delta)) }));
      };
      const up = () => {
        target.removeEventListener('pointermove', move);
        target.removeEventListener('pointerup', up);
        target.removeEventListener('pointercancel', up);
      };
      target.addEventListener('pointermove', move);
      target.addEventListener('pointerup', up);
      target.addEventListener('pointercancel', up);
    };

  return (
    <div
      ref={rootRef}
      className={cx('ditto', className)}
      data-theme={theme}
      data-density={d.view.options.density}
      style={
        {
          height,
          ...style,
          '--dt-fields-width': `${widths.fields}px`,
          '--dt-inspector-width': `${widths.inspector}px`,
        } as CSSProperties
      }
      onKeyDown={globalShortcuts ? undefined : onKey}
    >
      <PortalContext.Provider value={portal}>
        {!hideToolbar && <Toolbar start={toolbarStart} end={toolbarEnd} exportName={exportName} />}
        {!hideFilterBar && <FilterBar />}
        <div
          className={cx(
            'dt-body',
            d.panels.fields && 'has-fields',
            d.panels.inspector && 'has-inspector',
          )}
        >
          {d.panels.fields && (
            <>
              <FieldPanel onClose={() => d.setPanels({ fields: false })} />
              <div
                className="dt-panel-resizer"
                role="separator"
                aria-orientation="vertical"
                aria-label="Resize fields panel"
                onPointerDown={startResize('fields')}
              />
            </>
          )}
          <div className="dt-main">
            <Grid onRowClick={onRowClick} renderCell={renderCell} />
          </div>
          {d.panels.inspector && (
            <>
              <div
                className="dt-panel-resizer"
                role="separator"
                aria-orientation="vertical"
                aria-label="Resize inspector"
                onPointerDown={startResize('inspector')}
              />
              <Inspector onClose={() => d.setPanels({ inspector: false })} />
            </>
          )}
        </div>
        {!hideStatusBar && <StatusBar />}
        <FilterEditor />
        <CommandPalette />
      </PortalContext.Provider>
      <div ref={setPortal} className="dt-portal" />
    </div>
  );
}
