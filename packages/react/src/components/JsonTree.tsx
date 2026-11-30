import { isPlainObject, toText } from '@mdreano/ditto-core';
import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronRight } from '../icons';
import { cx } from '../utils';
import { CellValue, preview } from './CellValue';

export interface JsonTreeProps {
  value: unknown;
  /** Only keep nodes whose key or value contains this text (case-insensitive). */
  query?: string;
  /** Nodes deeper than this start collapsed. */
  defaultDepth?: number;
  /** Extra content (actions) rendered at the end of each node line. */
  renderActions?: (path: string[], value: unknown) => ReactNode;
  /** Marks nodes, e.g. the ones displayed as columns. */
  isHighlighted?: (path: string[]) => boolean;
}

const isContainer = (value: unknown): value is Record<string, unknown> | unknown[] =>
  Array.isArray(value) || isPlainObject(value);

function entries(value: Record<string, unknown> | unknown[]): Array<[string, unknown]> {
  return Array.isArray(value) ? value.map((item, i) => [String(i), item]) : Object.entries(value);
}

function matches(key: string, value: unknown, needle: string): boolean {
  if (key.toLowerCase().includes(needle)) return true;
  if (isContainer(value)) return entries(value).some(([k, v]) => matches(k, v, needle));
  return toText(value).toLowerCase().includes(needle);
}

/** A collapsible JSON viewer. */
export function JsonTree({
  value,
  query = '',
  defaultDepth = 2,
  renderActions,
  isHighlighted,
}: JsonTreeProps) {
  const needle = query.trim().toLowerCase();
  if (!isContainer(value)) {
    return (
      <div className="dt-jsontree">
        <CellValue value={value} />
      </div>
    );
  }
  return (
    <ul className="dt-jsontree" role="tree">
      {entries(value)
        .filter(([key, child]) => !needle || matches(key, child, needle))
        .map(([key, child]) => (
          <JsonNode
            key={key}
            name={key}
            value={child}
            path={[key]}
            depth={0}
            needle={needle}
            defaultDepth={defaultDepth}
            renderActions={renderActions}
            isHighlighted={isHighlighted}
            indexed={Array.isArray(value)}
          />
        ))}
    </ul>
  );
}

interface JsonNodeProps {
  name: string;
  value: unknown;
  path: string[];
  depth: number;
  needle: string;
  defaultDepth: number;
  indexed: boolean;
  renderActions?: JsonTreeProps['renderActions'];
  isHighlighted?: JsonTreeProps['isHighlighted'];
}

const CHILD_LIMIT = 200;

function JsonNode({
  name,
  value,
  path,
  depth,
  needle,
  defaultDepth,
  indexed,
  renderActions,
  isHighlighted,
}: JsonNodeProps) {
  const container = isContainer(value);
  const size = container ? entries(value).length : 0;
  const [open, setOpen] = useState(depth < defaultDepth && size <= 50);
  const [limit, setLimit] = useState(CHILD_LIMIT);
  // searching opens everything that matched
  const expanded = container && (open || !!needle);
  const children = container
    ? entries(value).filter(([key, child]) => !needle || matches(key, child, needle))
    : [];

  return (
    <li role="treeitem" aria-expanded={container ? expanded : undefined}>
      <div className={cx('dt-json-line', isHighlighted?.(path) && 'is-highlighted')}>
        {container ? (
          <button
            type="button"
            className="dt-twisty"
            aria-label={expanded ? `Collapse ${name}` : `Expand ${name}`}
            onClick={() => setOpen(!expanded)}
          >
            {expanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </button>
        ) : (
          <span className="dt-twisty" />
        )}
        <span className={cx('dt-json-key', indexed && 'is-index')}>{name}</span>
        <span className="dt-json-value">
          {container ? (
            <span className="dt-muted">
              {Array.isArray(value) ? `[${size}]` : `{${size}}`}{' '}
              {expanded ? '' : preview(value, 80)}
            </span>
          ) : (
            <CellValue value={value} />
          )}
        </span>
        {renderActions && <span className="dt-json-actions">{renderActions(path, value)}</span>}
      </div>
      {expanded && children.length > 0 && (
        <ul role="group">
          {children.slice(0, limit).map(([key, child]) => (
            <JsonNode
              key={key}
              name={key}
              value={child}
              path={[...path, key]}
              depth={depth + 1}
              needle={needle}
              defaultDepth={defaultDepth}
              indexed={Array.isArray(value)}
              renderActions={renderActions}
              isHighlighted={isHighlighted}
            />
          ))}
          {children.length > limit && (
            <li>
              <button
                type="button"
                className="dt-link-btn dt-json-more"
                onClick={() => setLimit(limit + CHILD_LIMIT)}
              >
                Show {Math.min(CHILD_LIMIT, children.length - limit)} more of{' '}
                {children.length - limit}
              </button>
            </li>
          )}
        </ul>
      )}
    </li>
  );
}
