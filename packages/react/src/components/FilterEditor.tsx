import {
  addFilter,
  facetValues,
  filterRows,
  findField,
  formatPath,
  numericRange,
  removeFilter,
  samePath,
  updateFilter,
  valueKey,
  type Filter,
  type FilterOp,
  type ViewRow,
} from '@mdreano/ditto-core';
import { useMemo, useState } from 'react';
import { useDittoContext } from '../context';
import { pathLabel, valueLabel } from '../describe';
import { cx, formatCount } from '../utils';
import { CellValue } from './CellValue';
import { Segmented } from './Menu';
import { Popover } from './Popover';
import { TypeBadge } from './TypeBadge';

type Tab = 'values' | 'range' | 'text' | 'presence';
type FilterPatch = Omit<Filter, 'id' | 'path'>;

const TABS: ReadonlyArray<{ value: Tab; label: string }> = [
  { value: 'values', label: 'Values' },
  { value: 'range', label: 'Range' },
  { value: 'text', label: 'Text' },
  { value: 'presence', label: 'Presence' },
];

const FAMILY: Record<Tab, readonly FilterOp[]> = {
  values: ['in', 'notIn'],
  range: ['between', 'gt', 'gte', 'lt', 'lte'],
  text: ['contains', 'notContains', 'eq', 'neq', 'regex'],
  presence: ['exists', 'missing', 'empty', 'notEmpty'],
};

const FACET_LIMIT = 1000;
const FACETS_SHOWN = 300;

/** The filter popover of the column currently edited (see `openFilterEditor`). */
export function FilterEditor() {
  const d = useDittoContext();
  const state = d.filterEditor;
  if (!state) return null;
  return (
    <FilterEditorPanel
      key={formatPath(state.path)}
      path={state.path}
      anchor={state.anchor}
      onClose={d.closeFilterEditor}
    />
  );
}

function FilterEditorPanel({
  path,
  anchor,
  onClose,
}: {
  path: string[];
  anchor: DOMRect;
  onClose: () => void;
}) {
  const d = useDittoContext();
  const { view, schema, setView } = d;
  const field = findField(schema, path);
  const here = view.filters.filter((filter) => samePath(filter.path, path));
  const find = (tab: Tab) => here.find((filter) => FAMILY[tab].includes(filter.op));

  const [tab, setTab] = useState<Tab>(() => {
    for (const { value } of TABS) if (find(value)) return value;
    if (field?.primaryType === 'number' && field.distinct > 30) return 'range';
    if (field?.primaryType === 'string' && field.distinct > 500) return 'text';
    return 'values';
  });

  // rows filtered by everything except this column, so that facets stay meaningful
  const othersKey = JSON.stringify([
    view.filters.filter((filter) => !samePath(filter.path, path)),
    view.search,
    view.options.searchScope,
  ]);
  const base = useMemo(
    () => filterRows(d.unwound, view, { exceptPath: path }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [d.unwound, othersKey],
  );

  const upsert = (family: Tab, patch: FilterPatch | null) =>
    setView(
      (v) => {
        const existing = v.filters.find(
          (filter) => samePath(filter.path, path) && FAMILY[family].includes(filter.op),
        );
        if (!patch) return existing ? removeFilter(v, existing.id) : v;
        if (existing) return updateFilter(v, existing.id, patch);
        return addFilter(v, { ...patch, path });
      },
      { merge: `filter:${formatPath(path)}:${family}` },
    );

  return (
    <Popover
      anchor={anchor}
      onClose={onClose}
      className="dt-filter-editor"
      label={`Filter ${pathLabel(path)}`}
    >
      <div className="dt-fe-header">
        <TypeBadge field={field} />
        <div className="dt-menu-titles">
          <div className="dt-menu-title">Filter {pathLabel(path)}</div>
          <code className="dt-path">{formatPath(path)}</code>
        </div>
      </div>
      <div className="dt-tabs" role="tablist">
        {TABS.map((item) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={tab === item.value}
            className={cx(
              'dt-tab',
              tab === item.value && 'is-on',
              find(item.value) && 'has-filter',
            )}
            onClick={() => setTab(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="dt-fe-body" role="tabpanel">
        {tab === 'values' && (
          <ValuesTab path={path} rows={base} filter={find('values')} upsert={upsert} />
        )}
        {tab === 'range' && (
          <RangeTab path={path} rows={base} filter={find('range')} upsert={upsert} />
        )}
        {tab === 'text' && (
          <TextTab
            filter={find('text')}
            upsert={upsert}
            numeric={field?.primaryType === 'number'}
          />
        )}
        {tab === 'presence' && <PresenceTab filter={find('presence')} upsert={upsert} />}
      </div>
      <div className="dt-fe-footer">
        <span className="dt-muted">{formatCount(d.rows.length)} rows match</span>
        <span className="dt-spacer-flex" />
        <button
          type="button"
          className="dt-btn dt-btn-ghost"
          disabled={here.length === 0}
          onClick={() =>
            setView((v) => ({
              ...v,
              filters: v.filters.filter((filter) => !samePath(filter.path, path)),
            }))
          }
        >
          Clear
        </button>
        <button type="button" className="dt-btn dt-btn-primary" onClick={onClose}>
          Done
        </button>
      </div>
    </Popover>
  );
}

interface TabProps {
  filter: Filter | undefined;
  upsert: (family: Tab, patch: FilterPatch | null) => void;
}

function ValuesTab({ path, rows, filter, upsert }: TabProps & { path: string[]; rows: ViewRow[] }) {
  const facets = useMemo(() => facetValues(rows, path, FACET_LIMIT), [rows, path]);
  const [query, setQuery] = useState('');
  const mode = filter?.op === 'notIn' ? 'notIn' : 'in';
  const current = filter?.values ?? [];
  const selected = new Set(current.map((value) => valueKey(value === null ? undefined : value)));
  const needle = query.trim().toLowerCase();
  const shown = needle
    ? facets.filter((facet) => valueLabel(facet.value).toLowerCase().includes(needle))
    : facets;
  const max = facets[0]?.count ?? 1;

  const apply = (values: unknown[], op: 'in' | 'notIn' = mode) =>
    upsert('values', values.length ? { op, values } : null);
  const toggle = (key: string, value: unknown) =>
    apply(
      selected.has(key) ? current.filter((item) => valueKey(item) !== key) : [...current, value],
    );

  return (
    <div className="dt-fe-values">
      <div className="dt-fe-row">
        <input
          className="dt-input"
          data-autofocus
          value={query}
          placeholder={`Search ${facets.length >= FACET_LIMIT ? `${FACET_LIMIT}+` : facets.length} values`}
          aria-label="Search values"
          onChange={(event) => setQuery(event.target.value)}
        />
        <Segmented
          label="Mode"
          value={mode}
          options={[
            { value: 'in', label: 'Keep', title: 'Keep rows with the checked values' },
            { value: 'notIn', label: 'Exclude', title: 'Hide rows with the checked values' },
          ]}
          onChange={(op) => current.length && apply(current, op)}
        />
      </div>
      <div className="dt-fe-row dt-fe-links">
        <button
          type="button"
          className="dt-link-btn"
          onClick={() => {
            const keys = new Set(selected);
            const extra = shown.filter((facet) => !keys.has(facet.key)).map((facet) => facet.value);
            apply([...current, ...extra]);
          }}
        >
          Check {needle ? 'matching' : 'all'}
        </button>
        <button
          type="button"
          className="dt-link-btn"
          disabled={!current.length}
          onClick={() => apply([])}
        >
          Uncheck all
        </button>
        <span className="dt-spacer-flex" />
        <span className="dt-muted">
          {selected.size ? `${selected.size} checked` : 'none checked = no filter'}
        </span>
      </div>
      <div className="dt-facets" role="group" aria-label="Values">
        {shown.slice(0, FACETS_SHOWN).map((facet) => (
          <label key={facet.key} className={cx('dt-facet', selected.has(facet.key) && 'is-on')}>
            <input
              type="checkbox"
              checked={selected.has(facet.key)}
              onChange={() => toggle(facet.key, facet.value)}
            />
            <span className="dt-facet-label">
              {facet.value === undefined ? (
                <span className="dt-null">(empty)</span>
              ) : (
                <CellValue value={facet.value} />
              )}
            </span>
            <button
              type="button"
              className="dt-facet-only"
              title="Keep only this value"
              onClick={(event) => {
                event.preventDefault();
                apply([facet.value], 'in');
              }}
            >
              only
            </button>
            <span className="dt-facet-count">{formatCount(facet.count)}</span>
            <span className="dt-facet-bar" style={{ width: `${(facet.count / max) * 100}%` }} />
          </label>
        ))}
        {shown.length === 0 && <div className="dt-muted dt-pad">No value matches “{query}”.</div>}
      </div>
      {(shown.length > FACETS_SHOWN || facets.length >= FACET_LIMIT) && (
        <div className="dt-hint">
          Only the most frequent values are listed — search to find others.
        </div>
      )}
    </div>
  );
}

function RangeTab({ path, rows, filter, upsert }: TabProps & { path: string[]; rows: ViewRow[] }) {
  const range = useMemo(() => numericRange(rows, path), [rows, path]);
  const [min, setMin] = useState(filter?.min !== undefined ? String(filter.min) : '');
  const [max, setMax] = useState(filter?.max !== undefined ? String(filter.max) : '');
  const parse = (text: string) => {
    const trimmed = text.trim();
    if (trimmed === '') return undefined;
    const n = Number(trimmed);
    return Number.isNaN(n) ? trimmed : n;
  };
  const apply = (nextMin: string, nextMax: string) => {
    const lo = parse(nextMin);
    const hi = parse(nextMax);
    upsert(
      'range',
      lo === undefined && hi === undefined ? null : { op: 'between', min: lo, max: hi },
    );
  };
  return (
    <div className="dt-fe-range">
      <div className="dt-fe-row">
        <label className="dt-field">
          <span>From</span>
          <input
            className="dt-input"
            data-autofocus
            value={min}
            placeholder={range ? String(range.min) : 'min'}
            onChange={(event) => {
              setMin(event.target.value);
              apply(event.target.value, max);
            }}
          />
        </label>
        <label className="dt-field">
          <span>To</span>
          <input
            className="dt-input"
            value={max}
            placeholder={range ? String(range.max) : 'max'}
            onChange={(event) => {
              setMax(event.target.value);
              apply(min, event.target.value);
            }}
          />
        </label>
      </div>
      <div className="dt-hint">
        {range
          ? `Values range from ${range.min} to ${range.max}. Bounds are inclusive.`
          : 'Works with numbers, and with dates or text compared alphabetically (e.g. 2024-01-01).'}
      </div>
    </div>
  );
}

const TEXT_OPS: ReadonlyArray<{ value: FilterOp; label: string }> = [
  { value: 'contains', label: 'contains' },
  { value: 'notContains', label: 'does not contain' },
  { value: 'eq', label: 'is exactly' },
  { value: 'neq', label: 'is not' },
  { value: 'regex', label: 'matches regex' },
];

function TextTab({ filter, upsert, numeric }: TabProps & { numeric: boolean }) {
  const [op, setOp] = useState<FilterOp>(filter?.op ?? 'contains');
  const [text, setText] = useState(filter?.value !== undefined ? String(filter.value) : '');
  const [caseSensitive, setCaseSensitive] = useState(!!filter?.caseSensitive);
  let error: string | null = null;
  if (op === 'regex' && text) {
    try {
      new RegExp(text);
    } catch (reason) {
      error = (reason as Error).message;
    }
  }
  const apply = (nextOp: FilterOp, nextText: string, nextCase: boolean) => {
    if (nextText === '') return upsert('text', null);
    if (nextOp === 'regex') {
      try {
        new RegExp(nextText);
      } catch {
        return;
      }
    }
    const asNumber = Number(nextText);
    const value =
      numeric && (nextOp === 'eq' || nextOp === 'neq') && !Number.isNaN(asNumber)
        ? asNumber
        : nextText;
    upsert('text', { op: nextOp, value, caseSensitive: nextCase || undefined });
  };
  return (
    <div className="dt-fe-text">
      <div className="dt-fe-row">
        <select
          className="dt-input dt-select"
          value={op}
          aria-label="Operator"
          onChange={(event) => {
            const next = event.target.value as FilterOp;
            setOp(next);
            apply(next, text, caseSensitive);
          }}
        >
          {TEXT_OPS.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        <input
          className={cx('dt-input', error && 'is-invalid')}
          data-autofocus
          value={text}
          placeholder="Text…"
          aria-label="Text"
          onChange={(event) => {
            setText(event.target.value);
            apply(op, event.target.value, caseSensitive);
          }}
        />
      </div>
      <label className="dt-checkbox">
        <input
          type="checkbox"
          checked={caseSensitive}
          onChange={(event) => {
            setCaseSensitive(event.target.checked);
            apply(op, text, event.target.checked);
          }}
        />
        Case sensitive
      </label>
      {error && <div className="dt-error">{error}</div>}
    </div>
  );
}

const PRESENCE: ReadonlyArray<{ value: FilterOp | 'any'; label: string; hint: string }> = [
  { value: 'any', label: 'Any', hint: 'No condition' },
  { value: 'notEmpty', label: 'Has a value', hint: 'Not missing, null, "" or []' },
  { value: 'empty', label: 'Is empty', hint: 'Missing, null, "" or []' },
  { value: 'exists', label: 'Field exists', hint: 'Even when null' },
  { value: 'missing', label: 'Field is missing', hint: 'The key is absent' },
];

function PresenceTab({ filter, upsert }: TabProps) {
  const current = filter?.op ?? 'any';
  return (
    <div className="dt-fe-presence" role="radiogroup" aria-label="Presence">
      {PRESENCE.map((item) => (
        <label key={item.value} className="dt-radio">
          <input
            type="radio"
            name="dt-presence"
            data-autofocus={item.value === current ? true : undefined}
            checked={current === item.value}
            onChange={() => upsert('presence', item.value === 'any' ? null : { op: item.value })}
          />
          <span>{item.label}</span>
          <span className="dt-muted">{item.hint}</span>
        </label>
      ))}
    </div>
  );
}
