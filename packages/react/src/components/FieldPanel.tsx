import {
  canExpand,
  columnState,
  createView,
  fieldChildren,
  flattenFields,
  formatPath,
  hideColumn,
  isUnwound,
  setHint,
  showColumn,
  toggleColumn,
  toggleGroupBy,
  toggleUnwind,
  type FieldNode,
} from '@mdreano/ditto-core';
import { useMemo, useState, type ReactNode } from 'react';
import { useDittoContext } from '../context';
import { pathLabel } from '../describe';
import { endDrag, startDrag } from '../dnd';
import { ChevronDown, ChevronRight, Close, Filter, Group, Search, Split } from '../icons';
import { cx, formatCount, fuzzyScore, percent } from '../utils';
import { TypeBadge } from './TypeBadge';

const SEARCH_LIMIT = 200;

export interface FieldPanelProps {
  onClose?: () => void;
}

/** Searchable tree of every field found in the data: tick fields to show them as columns. */
export function FieldPanel({ onClose }: FieldPanelProps) {
  const d = useDittoContext();
  const { schema } = d;
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set());

  const all = useMemo(() => flattenFields(schema), [schema]);
  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return null;
    return all
      .map((field) => ({
        field,
        score: Math.max(fuzzyScore(q, formatPath(field.path)), fuzzyScore(q, field.key) + 50),
      }))
      .filter((item) => item.score >= 0)
      .sort((a, b) => b.score - a.score || a.field.path.length - b.field.path.length)
      .slice(0, SEARCH_LIMIT)
      .map((item) => item.field);
  }, [all, query]);

  const toggleOpen = (id: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const renderTree = (nodes: FieldNode[], depth: number): ReactNode =>
    nodes.map((field) => {
      const expandable = canExpand(field);
      const isOpen = open.has(field.id);
      return (
        <li
          key={field.id}
          role="treeitem"
          aria-expanded={expandable ? isOpen : undefined}
          aria-level={depth + 1}
        >
          <FieldRow
            field={field}
            depth={depth}
            expandable={expandable}
            open={isOpen}
            onToggleOpen={() => toggleOpen(field.id)}
          />
          {expandable && isOpen && (
            <ul role="group">{renderTree(fieldChildren(field), depth + 1)}</ul>
          )}
        </li>
      );
    });

  const topLevel = fieldChildren(schema.root);
  const shown = d.view.columns.length;

  return (
    <aside className="dt-panel dt-fields" aria-label="Fields">
      <div className="dt-panel-header">
        <span className="dt-panel-title">Fields</span>
        <span className="dt-muted">
          {shown} shown · {formatCount(all.length)} found
        </span>
        <span className="dt-spacer-flex" />
        {onClose && (
          <button
            type="button"
            className="dt-icon-btn"
            aria-label="Close fields"
            title="Close"
            onClick={onClose}
          >
            <Close />
          </button>
        )}
      </div>
      <div className="dt-panel-search">
        <Search size={14} />
        <input
          className="dt-input dt-input-bare"
          value={query}
          placeholder="Find a field…"
          aria-label="Find a field"
          data-ditto-field-search
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && query) {
              event.stopPropagation();
              setQuery('');
            }
          }}
        />
      </div>
      <div className="dt-panel-body">
        {results ? (
          <ul className="dt-tree" role="tree" aria-label="Matching fields">
            {results.map((field) => (
              <li key={field.id} role="treeitem">
                <FieldRow field={field} depth={0} showPath />
              </li>
            ))}
            {results.length === 0 && (
              <li className="dt-muted dt-pad">No field matches “{query}”.</li>
            )}
          </ul>
        ) : (
          <ul className="dt-tree" role="tree" aria-label="Fields">
            {renderTree(topLevel, 0)}
          </ul>
        )}
      </div>
      <div className="dt-panel-footer">
        <button
          type="button"
          className="dt-link-btn"
          onClick={() =>
            d.setView((v) => topLevel.reduce((acc, field) => showColumn(acc, field.path), v))
          }
        >
          Show top level
        </button>
        <button
          type="button"
          className="dt-link-btn"
          disabled={shown === 0}
          onClick={() => d.setView((v) => ({ ...v, columns: [] }))}
        >
          Hide all
        </button>
        <button
          type="button"
          className="dt-link-btn"
          title="Show the fields with the most values"
          onClick={() => d.setView((v) => ({ ...v, columns: createView(schema).columns }))}
        >
          Auto
        </button>
      </div>
    </aside>
  );
}

interface FieldRowProps {
  field: FieldNode;
  depth: number;
  expandable?: boolean;
  open?: boolean;
  onToggleOpen?: () => void;
  showPath?: boolean;
}

function FieldRow({ field, depth, expandable, open, onToggleOpen, showPath }: FieldRowProps) {
  const d = useDittoContext();
  const { view, schema, setView } = d;
  const state = columnState(view, field.path);
  const total = schema.scannedRows || 1;
  const fill = Math.min(field.rowsNonEmpty / total, 1);
  const grouped = view.groupBy.some((path) => formatPath(path) === field.id);
  const splittable = field.kind === 'array' || field.kind === 'map';
  const split = splittable && isUnwound(view, field.path);
  const filtered = view.filters.some((filter) => formatPath(filter.path) === field.id);
  const hint = view.hints[field.id];
  const canHint = field.kind === 'object' || field.kind === 'map';
  const label = showPath ? pathLabel(field.path) : field.key;
  const stats = [
    `${percent(field.rowsNonEmpty, total)} filled`,
    field.kind === 'primitive'
      ? `${field.distinctCapped ? '>' : ''}${formatCount(field.distinct)} distinct`
      : null,
    field.constant ? 'constant' : null,
    field.kind === 'map' && field.keyCount ? `${formatCount(field.keyCount)} keys` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <div
      className={cx('dt-field-row', state !== 'none' && 'is-shown')}
      style={{ paddingLeft: 6 + depth * 14 }}
      draggable
      onDragStart={(event) => startDrag(event, { kind: 'column', path: field.path, id: field.id })}
      onDragEnd={endDrag}
      title={`${formatPath(field.path)}\n${stats}`}
    >
      {expandable ? (
        <button
          type="button"
          className="dt-twisty"
          aria-label={open ? `Collapse ${field.key}` : `Expand ${field.key}`}
          onClick={onToggleOpen}
        >
          {open ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
        </button>
      ) : (
        <span className="dt-twisty" />
      )}
      <input
        type="checkbox"
        className="dt-field-check"
        checked={state === 'all'}
        ref={(input) => {
          if (input) input.indeterminate = state === 'some';
        }}
        aria-label={`Show ${pathLabel(field.path)}`}
        onChange={() =>
          setView((v) =>
            state === 'some' ? hideColumn(v, field.path) : toggleColumn(v, field.path),
          )
        }
      />
      <TypeBadge field={field} />
      <span className="dt-field-name">
        <span className="dt-field-label">{label}</span>
        {field.constant && <span className="dt-tag">const</span>}
      </span>
      <span className="dt-field-actions">
        <button
          type="button"
          className={cx('dt-icon-btn', filtered && 'is-on')}
          title="Filter"
          aria-label={`Filter ${label}`}
          onClick={(event) => d.openFilterEditor(field.path, event.currentTarget)}
        >
          <Filter size={13} />
        </button>
        {field.kind === 'primitive' && (
          <button
            type="button"
            className={cx('dt-icon-btn', grouped && 'is-on')}
            title={grouped ? 'Ungroup' : 'Group rows by this field'}
            aria-label={`Group by ${label}`}
            onClick={() => setView((v) => toggleGroupBy(v, field.path))}
          >
            <Group size={13} />
          </button>
        )}
        {splittable && (
          <button
            type="button"
            className={cx('dt-icon-btn', split && 'is-on')}
            title={split ? 'Merge rows back' : 'One row per element'}
            aria-label={`Split rows on ${label}`}
            onClick={() => setView((v) => toggleUnwind(v, field.path))}
          >
            <Split size={13} />
          </button>
        )}
        {canHint && (
          <button
            type="button"
            className={cx('dt-icon-btn dt-hint-btn', hint && 'is-on')}
            title={
              field.kind === 'map'
                ? 'Detected as a dictionary (keys are data). Click to treat as a regular object.'
                : 'Treat as a dictionary: keys become data'
            }
            aria-label={field.kind === 'map' ? 'Treat as object' : 'Treat as dictionary'}
            onClick={() =>
              setView((v) =>
                setHint(v, field.id, hint ? null : field.kind === 'map' ? 'object' : 'map'),
              )
            }
          >
            {field.kind === 'map' ? 'K:V' : '{}'}
          </button>
        )}
      </span>
      <span className="dt-fill" aria-hidden="true">
        <span style={{ width: `${fill * 100}%` }} />
      </span>
    </div>
  );
}
