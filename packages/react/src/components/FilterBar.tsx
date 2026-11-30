import {
  clearFilters,
  removeFilter,
  setGroupBy,
  setSort,
  toggleGroupBy,
  toggleUnwind,
  updateFilter,
  samePath,
} from '@mdreano/ditto-core';
import { useState, type DragEvent } from 'react';
import { useDittoContext } from '../context';
import { describeFilter, pathLabel } from '../describe';
import { dragPayload, isDittoDrag } from '../dnd';
import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  Close,
  Collapse,
  Expand,
  Filter,
  Group,
  Split,
} from '../icons';
import { cx } from '../utils';
import { isComparing, stopComparing } from './Toolbar';

/** Active grouping, splits, filters and sorting as removable chips. Columns can be dropped here to group. */
export function FilterBar() {
  const d = useDittoContext();
  const { view, setView } = d;
  const [over, setOver] = useState(false);
  const empty =
    view.groupBy.length === 0 &&
    view.unwind.length === 0 &&
    view.filters.length === 0 &&
    view.sort.length === 0;

  const onDragOver = (event: DragEvent) => {
    if (!isDittoDrag(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'link';
    setOver(true);
  };
  const onDrop = (event: DragEvent) => {
    setOver(false);
    const payload = dragPayload(event);
    if (!payload) return;
    event.preventDefault();
    if (!view.groupBy.some((path) => samePath(path, payload.path)))
      setView((v) => toggleGroupBy(v, payload.path));
  };

  return (
    <div
      className={cx('dt-filterbar', over && 'is-drop-target', empty && 'is-empty')}
      onDragOver={onDragOver}
      onDragLeave={() => setOver(false)}
      onDrop={onDrop}
    >
      <div className="dt-groupzone" aria-label="Grouping">
        <Group size={14} className="dt-groupzone-icon" />
        {view.groupBy.length === 0 ? (
          <span className="dt-muted dt-drop-hint">Drag a column here to group</span>
        ) : (
          view.groupBy.map((path, i) => (
            <span key={path.join('\u0000')} className="dt-chip-wrap">
              {i > 0 && <ChevronRight size={12} className="dt-muted" />}
              <span className="dt-chip dt-chip-group">
                <span className="dt-chip-text">{pathLabel(path)}</span>
                <button
                  type="button"
                  className="dt-chip-x"
                  aria-label={`Stop grouping by ${pathLabel(path)}`}
                  onClick={() =>
                    setView((v) =>
                      setGroupBy(
                        v,
                        v.groupBy.filter((_, j) => j !== i),
                      ),
                    )
                  }
                >
                  <Close size={10} />
                </button>
              </span>
            </span>
          ))
        )}
        {view.groupBy.length > 0 && (
          <>
            <button
              type="button"
              className="dt-icon-btn"
              title="Expand all groups"
              aria-label="Expand all groups"
              onClick={() => d.setAllGroups(true)}
            >
              <Expand size={13} />
            </button>
            <button
              type="button"
              className="dt-icon-btn"
              title="Collapse all groups"
              aria-label="Collapse all groups"
              onClick={() => d.setAllGroups(false)}
            >
              <Collapse size={13} />
            </button>
          </>
        )}
      </div>

      {view.unwind.map((path) => (
        <span
          key={`split:${path.join('\u0000')}`}
          className="dt-chip dt-chip-split"
          title="One row per element"
        >
          <Split size={12} />
          <span className="dt-chip-text">{pathLabel(path)}</span>
          <button
            type="button"
            className="dt-chip-x"
            aria-label={`Stop splitting ${pathLabel(path)}`}
            onClick={() => setView((v) => toggleUnwind(v, path))}
          >
            <Close size={10} />
          </button>
        </span>
      ))}

      {view.filters.map((filter) => {
        const compare = filter.op === 'rows';
        return (
          <span
            key={filter.id}
            className={cx('dt-chip dt-chip-filter', filter.disabled && 'is-disabled')}
          >
            <button
              type="button"
              className="dt-chip-toggle"
              title={filter.disabled ? 'Enable filter' : 'Disable filter'}
              aria-label={filter.disabled ? 'Enable filter' : 'Disable filter'}
              aria-pressed={!filter.disabled}
              onClick={() =>
                setView((v) => updateFilter(v, filter.id, { disabled: !filter.disabled }))
              }
            >
              <Filter size={12} />
            </button>
            <button
              type="button"
              className="dt-chip-text"
              title={compare ? 'Comparing selected rows' : 'Edit filter'}
              disabled={compare}
              onClick={(event) => d.openFilterEditor(filter.path, event.currentTarget)}
            >
              {compare ? `Comparing ${filter.values?.length ?? 0} rows` : describeFilter(filter)}
            </button>
            <button
              type="button"
              className="dt-chip-x"
              aria-label="Remove filter"
              onClick={() =>
                setView((v) =>
                  compare && isComparing(v) ? stopComparing(v) : removeFilter(v, filter.id),
                )
              }
            >
              <Close size={10} />
            </button>
          </span>
        );
      })}

      {view.sort.map((sort, i) => (
        <span key={`sort:${sort.path.join('\u0000')}`} className="dt-chip dt-chip-sort">
          <button
            type="button"
            className="dt-chip-text"
            title="Reverse order"
            onClick={() =>
              setView((v) =>
                setSort(
                  v,
                  v.sort.map((item, j) =>
                    j === i ? { ...item, dir: item.dir === 'asc' ? 'desc' : 'asc' } : item,
                  ),
                ),
              )
            }
          >
            {sort.dir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
            {view.sort.length > 1 && <sup>{i + 1}</sup>}
            {pathLabel(sort.path)}
          </button>
          <button
            type="button"
            className="dt-chip-x"
            aria-label={`Stop sorting by ${pathLabel(sort.path)}`}
            onClick={() =>
              setView((v) =>
                setSort(
                  v,
                  v.sort.filter((_, j) => j !== i),
                ),
              )
            }
          >
            <Close size={10} />
          </button>
        </span>
      ))}

      <span className="dt-spacer-flex" />
      {(view.filters.length > 0 || view.search) && (
        <button
          type="button"
          className="dt-link-btn"
          onClick={() => setView((v) => stopComparing(clearFilters(v)))}
        >
          Clear filters
        </button>
      )}
      {!empty && (
        <button
          type="button"
          className="dt-link-btn"
          title="Remove grouping, splits, filters and sorting"
          onClick={() =>
            setView((v) => ({
              ...stopComparing(clearFilters(v)),
              groupBy: [],
              unwind: [],
              sort: [],
            }))
          }
        >
          Clear all
        </button>
      )}
    </div>
  );
}
