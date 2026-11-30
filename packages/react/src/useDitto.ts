import {
  createView,
  filterRows,
  flattenGroups,
  formatPath,
  groupRows,
  inferSchema,
  normalizeView,
  sortRows,
  toViewRows,
  unwindRows,
  visibleColumns,
  type ColumnSpec,
  type DisplayItem,
  type GroupNode,
  type JsonRow,
  type Schema,
  type ViewRow,
  type ViewState,
} from '@mdreano/ditto-core';
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { normalizeRecords } from './utils';

export interface UseDittoOptions {
  /** The list of records to explore (objects; other values are wrapped as `{ value }`). */
  data: readonly unknown[];
  /** Precomputed schema (e.g. inferred in a worker). Inferred from `data` otherwise. */
  schema?: Schema;
  /** Controlled view state. */
  view?: ViewState;
  /** Initial view (uncontrolled). Defaults to the top-level fields. */
  defaultView?: ViewState | ((schema: Schema) => ViewState);
  onViewChange?: (view: ViewState) => void;
  /** Persist the view in localStorage under this key (uncontrolled mode). */
  storageKey?: string;
  /** Maximum number of columns of the default view. */
  maxColumns?: number;
}

export interface UpdateOptions {
  /** Consecutive updates with the same merge key make a single undo step (typing, resizing). */
  merge?: string;
}

export interface FilterEditorState {
  path: string[];
  anchor: DOMRect;
}

export interface PanelsState {
  fields: boolean;
  inspector: boolean;
}

export interface DittoController {
  records: JsonRow[];
  schema: Schema;
  view: ViewState;
  setView: (next: ViewState | ((view: ViewState) => ViewState), options?: UpdateOptions) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  resetView: () => void;
  /** Rows after unwind, before filtering. */
  unwound: ViewRow[];
  /** Rows after filters, search and sort. */
  rows: ViewRow[];
  groups: GroupNode[];
  /** Lines to display (group headers and rows). */
  items: DisplayItem[];
  /** Displayed columns, pinned first. */
  columns: ColumnSpec[];
  autoHidden: string[];
  /** True while a deferred update is being computed. */
  pending: boolean;

  inspected: ViewRow | null;
  inspect: (row: ViewRow | null) => void;
  activeColumn: string | null;
  setActiveColumn: (id: string | null) => void;

  selection: ReadonlySet<string>;
  toggleSelection: (id: string, range?: boolean) => void;
  setSelection: (ids: Iterable<string>) => void;

  isGroupExpanded: (group: GroupNode) => boolean;
  toggleGroup: (group: GroupNode) => void;
  setAllGroups: (expanded: boolean) => void;

  panels: PanelsState;
  setPanels: (update: Partial<PanelsState>) => void;

  filterEditor: FilterEditorState | null;
  openFilterEditor: (path: readonly string[], anchor: Element | DOMRect) => void;
  closeFilterEditor: () => void;

  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
}

interface History {
  past: ViewState[];
  future: ViewState[];
  merge?: string;
  mergeAt: number;
}

const HISTORY_LIMIT = 100;
const MERGE_WINDOW = 1000;

function loadStored(key: string | undefined): ViewState | undefined {
  if (!key || typeof localStorage === 'undefined') return undefined;
  try {
    const raw = localStorage.getItem(key);
    return raw ? normalizeView(JSON.parse(raw)) : undefined;
  } catch {
    return undefined;
  }
}

/** All the state behind a Ditto table. Use it with `DittoProvider` to compose your own layout. */
export function useDitto(options: UseDittoOptions): DittoController {
  const {
    data,
    schema: schemaProp,
    view: controlledView,
    onViewChange,
    storageKey,
    maxColumns,
  } = options;
  const records = useMemo(() => normalizeRecords(data), [data]);

  const baseSchema = useMemo(() => schemaProp ?? inferSchema(records), [schemaProp, records]);

  const [internalView, setInternalView] = useState<ViewState>(() => {
    const stored = loadStored(storageKey);
    if (stored) return stored;
    const initial = options.defaultView;
    if (typeof initial === 'function') return initial(baseSchema);
    return initial ?? createView(baseSchema, { maxColumns });
  });
  const view = controlledView ?? internalView;
  const viewRef = useRef(view);
  viewRef.current = view;

  const hintsKey = JSON.stringify(view.hints);
  const schema = useMemo(
    () =>
      Object.keys(view.hints).length ? inferSchema(records, { hints: view.hints }) : baseSchema,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [records, baseSchema, hintsKey],
  );

  const [history, setHistory] = useState<History>({ past: [], future: [], mergeAt: 0 });
  const historyRef = useRef(history);
  historyRef.current = history;

  const commit = useCallback(
    (next: ViewState) => {
      viewRef.current = next;
      if (!controlledView) setInternalView(next);
      onViewChange?.(next);
    },
    [controlledView, onViewChange],
  );

  const setView = useCallback<DittoController['setView']>(
    (update, updateOptions = {}) => {
      const current = viewRef.current;
      const next = typeof update === 'function' ? update(current) : update;
      if (next === current) return;
      const now = Date.now();
      const h = historyRef.current;
      const merging =
        !!updateOptions.merge && h.merge === updateOptions.merge && now - h.mergeAt < MERGE_WINDOW;
      const nextHistory: History = {
        past: merging ? h.past : [...h.past, current].slice(-HISTORY_LIMIT),
        future: [],
        merge: updateOptions.merge,
        mergeAt: now,
      };
      historyRef.current = nextHistory;
      setHistory(nextHistory);
      commit(next);
    },
    [commit],
  );

  const undo = useCallback(() => {
    const h = historyRef.current;
    const previous = h.past.at(-1);
    if (!previous) return;
    const nextHistory = {
      past: h.past.slice(0, -1),
      future: [viewRef.current, ...h.future],
      mergeAt: 0,
    };
    historyRef.current = nextHistory;
    setHistory(nextHistory);
    commit(previous);
  }, [commit]);

  const redo = useCallback(() => {
    const h = historyRef.current;
    const next = h.future[0];
    if (!next) return;
    const nextHistory = {
      past: [...h.past, viewRef.current],
      future: h.future.slice(1),
      mergeAt: 0,
    };
    historyRef.current = nextHistory;
    setHistory(nextHistory);
    commit(next);
  }, [commit]);

  const resetView = useCallback(() => {
    setView(createView(baseSchema, { maxColumns }));
  }, [setView, baseSchema, maxColumns]);

  useEffect(() => {
    if (!storageKey || controlledView || typeof localStorage === 'undefined') return;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(internalView));
      } catch {
        // storage full or unavailable: ignore
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [storageKey, controlledView, internalView]);

  /* ---------------- pipeline (deferred to keep typing responsive) ---------------- */

  const deferred = useDeferredValue(view);
  const pending = deferred !== view;
  const base = useMemo(() => toViewRows(records), [records]);
  const unwound = useMemo(() => unwindRows(base, deferred.unwind), [base, deferred.unwind]);
  const searchColumns = deferred.options.searchScope === 'visible' ? deferred.columns : null;
  const filtered = useMemo(
    () => filterRows(unwound, deferred),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [unwound, deferred.filters, deferred.search, deferred.options.searchScope, searchColumns],
  );
  const rows = useMemo(() => sortRows(filtered, deferred.sort), [filtered, deferred.sort]);
  const groups = useMemo(
    () => groupRows(rows, deferred.groupBy, deferred.sort),
    [rows, deferred.groupBy, deferred.sort],
  );
  const { columns, autoHidden } = useMemo(
    () => visibleColumns(view, rows),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [view.columns, view.options.hideEmpty, view.options.hideConstant, view.groupBy, rows],
  );

  /* ---------------- groups ---------------- */

  const groupKey = deferred.groupBy.map(formatPath).join('|');
  const [expansion, setExpansion] = useState<{
    key: string;
    all: boolean;
    toggled: ReadonlySet<string>;
  }>({
    key: groupKey,
    all: false,
    toggled: new Set(),
  });
  const currentExpansion = useMemo(
    () =>
      expansion.key === groupKey
        ? expansion
        : { key: groupKey, all: false, toggled: new Set<string>() },
    [expansion, groupKey],
  );
  const isGroupExpanded = useCallback(
    (group: GroupNode) => currentExpansion.all !== currentExpansion.toggled.has(group.id),
    [currentExpansion],
  );
  const toggleGroup = useCallback(
    (group: GroupNode) =>
      setExpansion((state) => {
        const base =
          state.key === groupKey
            ? state
            : { key: groupKey, all: false, toggled: new Set<string>() };
        const toggled = new Set(base.toggled);
        if (toggled.has(group.id)) toggled.delete(group.id);
        else toggled.add(group.id);
        return { ...base, toggled };
      }),
    [groupKey],
  );
  const setAllGroups = useCallback(
    (expanded: boolean) => setExpansion({ key: groupKey, all: expanded, toggled: new Set() }),
    [groupKey],
  );

  const items = useMemo<DisplayItem[]>(
    () =>
      groups.length > 0
        ? flattenGroups(groups, isGroupExpanded)
        : rows.map((row) => ({ type: 'row' as const, row, depth: 0 })),
    [groups, rows, isGroupExpanded],
  );

  /* ---------------- inspection & selection ---------------- */

  const [inspectedId, setInspectedId] = useState<string | null>(null);
  const [activeColumn, setActiveColumn] = useState<string | null>(null);
  const rowById = useMemo(() => new Map(unwound.map((row) => [row.id, row])), [unwound]);
  const inspected = inspectedId !== null ? (rowById.get(inspectedId) ?? null) : null;

  const [panels, setPanelsState] = useState<PanelsState>({ fields: true, inspector: false });
  const setPanels = useCallback(
    (update: Partial<PanelsState>) => setPanelsState((p) => ({ ...p, ...update })),
    [],
  );
  const inspect = useCallback(
    (row: ViewRow | null) => {
      setInspectedId(row?.id ?? null);
      if (row) setPanels({ inspector: true });
    },
    [setPanels],
  );

  const [selection, setSelectionState] = useState<ReadonlySet<string>>(new Set());
  const anchorRef = useRef<string | null>(null);
  const rowsRef = useRef(rows);
  rowsRef.current = rows;
  const toggleSelection = useCallback((id: string, range = false) => {
    setSelectionState((current) => {
      const next = new Set(current);
      const anchor = anchorRef.current;
      if (range && anchor !== null) {
        const list = rowsRef.current;
        const a = list.findIndex((row) => row.id === anchor);
        const b = list.findIndex((row) => row.id === id);
        if (a >= 0 && b >= 0) {
          for (let i = Math.min(a, b); i <= Math.max(a, b); i += 1)
            next.add((list[i] as ViewRow).id);
          return next;
        }
      }
      if (next.has(id)) next.delete(id);
      else next.add(id);
      anchorRef.current = id;
      return next;
    });
  }, []);
  const setSelection = useCallback((ids: Iterable<string>) => setSelectionState(new Set(ids)), []);

  const [filterEditor, setFilterEditor] = useState<FilterEditorState | null>(null);
  const openFilterEditor = useCallback((path: readonly string[], anchor: Element | DOMRect) => {
    const rect = 'getBoundingClientRect' in anchor ? anchor.getBoundingClientRect() : anchor;
    setFilterEditor({ path: [...path], anchor: rect });
  }, []);
  const closeFilterEditor = useCallback(() => setFilterEditor(null), []);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return {
    records,
    schema,
    view,
    setView,
    undo,
    redo,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    resetView,
    unwound,
    rows,
    groups,
    items,
    columns,
    autoHidden,
    pending,
    inspected,
    inspect,
    activeColumn,
    setActiveColumn,
    selection,
    toggleSelection,
    setSelection,
    isGroupExpanded,
    toggleGroup,
    setAllGroups,
    panels,
    setPanels,
    filterEditor,
    openFilterEditor,
    closeFilterEditor,
    paletteOpen,
    setPaletteOpen,
  };
}
