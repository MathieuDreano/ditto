import {
  addFilter,
  cellValue,
  isEmpty,
  isPrimitive,
  samePath,
  setValuesFilter,
  toText,
  toggleGroupBy,
  truncate,
  valueKey,
  type ColumnSpec,
  type ViewRow,
  type ViewState,
} from '@mdreano/ditto-core';
import { useDittoContext } from '../context';
import { columnLabel, valueLabel } from '../describe';
import { Check, Copy, EyeOff, Filter, Group, Inspector } from '../icons';
import { copyText } from '../utils';
import { MenuHeading, MenuItem, MenuList, MenuSeparator } from './Menu';
import { Popover } from './Popover';

export interface CellMenuProps {
  row: ViewRow;
  column: ColumnSpec | null;
  anchor: DOMRect;
  onClose: () => void;
}

function exclude(view: ViewState, path: string[], value: unknown): ViewState {
  const existing = view.filters.find(
    (filter) => (filter.op === 'in' || filter.op === 'notIn') && samePath(filter.path, path),
  );
  if (existing?.op === 'in') {
    const key = valueKey(value);
    return setValuesFilter(
      view,
      path,
      (existing.values ?? []).filter((item) => valueKey(item) !== key),
      'in',
    );
  }
  return setValuesFilter(view, path, [...(existing?.values ?? []), value], 'notIn');
}

/** Quick actions on a cell: keep / exclude its value, group, copy, inspect. */
export function CellMenu({ row, column, anchor, onClose }: CellMenuProps) {
  const d = useDittoContext();
  const run = (update: (v: ViewState) => ViewState) => {
    d.setView(update);
    onClose();
  };
  const value = column ? cellValue(row, column.path) : undefined;
  const label = column ? columnLabel(column) : '';
  const elements =
    Array.isArray(value) && value.length > 0 && value.every(isPrimitive)
      ? [...new Set(value)].slice(0, 6)
      : [];

  return (
    <Popover anchor={anchor} onClose={onClose} className="dt-cell-menu" label="Cell actions">
      <MenuList>
        {column && (
          <>
            <MenuHeading>
              {label}: {truncate(valueLabel(isEmpty(value) ? undefined : value), 40)}
            </MenuHeading>
            {isEmpty(value) ? (
              <>
                <MenuItem
                  icon={<Filter />}
                  onSelect={() => run((v) => addFilter(v, { path: column.path, op: 'empty' }))}
                >
                  Only rows where {label} is empty
                </MenuItem>
                <MenuItem
                  icon={<EyeOff />}
                  onSelect={() => run((v) => addFilter(v, { path: column.path, op: 'notEmpty' }))}
                >
                  Hide rows where {label} is empty
                </MenuItem>
              </>
            ) : isPrimitive(value) ? (
              <>
                <MenuItem
                  icon={<Filter />}
                  onSelect={() => run((v) => setValuesFilter(v, column.path, [value], 'in'))}
                >
                  Only “{truncate(valueLabel(value), 32)}”
                </MenuItem>
                <MenuItem
                  icon={<EyeOff />}
                  onSelect={() => run((v) => exclude(v, column.path, value))}
                >
                  Exclude “{truncate(valueLabel(value), 32)}”
                </MenuItem>
              </>
            ) : (
              elements.map((element) => (
                <MenuItem
                  key={valueKey(element)}
                  icon={<Filter />}
                  onSelect={() => run((v) => setValuesFilter(v, column.path, [element], 'in'))}
                >
                  Only rows with “{truncate(valueLabel(element), 32)}”
                </MenuItem>
              ))
            )}
            <MenuItem icon={<Group />} onSelect={() => run((v) => toggleGroupBy(v, column.path))}>
              Group by {label}
            </MenuItem>
            <MenuItem
              icon={<Copy />}
              onSelect={() => {
                void copyText(toText(value));
                onClose();
              }}
            >
              Copy value
            </MenuItem>
            <MenuSeparator />
          </>
        )}
        <MenuItem
          icon={<Inspector />}
          onSelect={() => {
            d.inspect(row);
            onClose();
          }}
        >
          Inspect row
        </MenuItem>
        <MenuItem
          icon={<Check />}
          checked={d.selection.has(row.id)}
          onSelect={() => {
            d.toggleSelection(row.id);
            onClose();
          }}
        >
          Select row
        </MenuItem>
        <MenuItem
          icon={<Copy />}
          onSelect={() => {
            void copyText(JSON.stringify(row.data, null, 2));
            onClose();
          }}
        >
          Copy record as JSON
        </MenuItem>
      </MenuList>
    </Popover>
  );
}
