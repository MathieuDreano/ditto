import type { KeyboardEvent, ReactNode } from 'react';
import { Check } from '../icons';
import { cx } from '../utils';

export function MenuList({ children, className }: { children: ReactNode; className?: string }) {
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('.dt-menu-item:not(:disabled)'),
    );
    if (buttons.length === 0) return;
    event.preventDefault();
    const index = buttons.indexOf(document.activeElement as HTMLElement);
    const next = event.key === 'ArrowDown' ? index + 1 : index - 1;
    buttons[(next + buttons.length) % buttons.length]?.focus();
  };
  return (
    <div role="menu" className={cx('dt-menu', className)} onKeyDown={onKeyDown}>
      {children}
    </div>
  );
}

export interface MenuItemProps {
  icon?: ReactNode;
  children: ReactNode;
  onSelect: () => void;
  checked?: boolean;
  disabled?: boolean;
  hint?: ReactNode;
  danger?: boolean;
}

export function MenuItem({
  icon,
  children,
  onSelect,
  checked,
  disabled,
  hint,
  danger,
}: MenuItemProps) {
  return (
    <button
      type="button"
      role={checked === undefined ? 'menuitem' : 'menuitemcheckbox'}
      aria-checked={checked}
      className={cx('dt-menu-item', danger && 'is-danger')}
      disabled={disabled}
      onClick={onSelect}
    >
      <span className="dt-menu-icon">{checked ? <Check /> : icon}</span>
      <span className="dt-menu-label">{children}</span>
      {hint !== undefined && <span className="dt-menu-hint">{hint}</span>}
    </button>
  );
}

export function MenuSeparator() {
  return <div className="dt-menu-sep" role="separator" />;
}

export function MenuHeading({ children }: { children: ReactNode }) {
  return <div className="dt-menu-heading">{children}</div>;
}

export interface SegmentedProps<T extends string> {
  value: T;
  options: ReadonlyArray<{ value: T; label: ReactNode; title?: string }>;
  onChange: (value: T) => void;
  label: string;
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: SegmentedProps<T>) {
  return (
    <div className="dt-segmented" role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={option.value === value}
          title={option.title}
          className={cx('dt-segment', option.value === value && 'is-on')}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
