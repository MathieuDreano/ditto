import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DittoTable } from '../src';

const people = [
  {
    id: 1,
    name: 'Ada',
    team: 'core',
    tags: ['math', 'engines'],
    address: { city: 'London', zip: 'N1' },
  },
  {
    id: 2,
    name: 'Linus',
    team: 'kernel',
    tags: ['c'],
    address: { city: 'Helsinki', zip: '00100' },
  },
  { id: 3, name: 'Grace', team: 'core', tags: [], address: { city: 'Arlington', zip: '22201' } },
];

function setup(props: Partial<Parameters<typeof DittoTable>[0]> = {}) {
  const onViewChange = vi.fn();
  const utils = render(
    <DittoTable data={people} height={600} onViewChange={onViewChange} {...props} />,
  );
  const grid = screen.getByRole('grid', { name: 'Data' });
  const headers = () =>
    within(grid)
      .getAllByRole('columnheader')
      .map((header) => header.textContent ?? '');
  return { ...utils, grid, headers, onViewChange };
}

const rowsText = (grid: HTMLElement) =>
  within(grid)
    .queryAllByRole('row')
    .map((row) => row.textContent ?? '');

describe('DittoTable', () => {
  it('infers columns and renders every record without configuration', () => {
    const { grid, headers } = setup();
    expect(headers().join(' ')).toMatch(/name/);
    expect(headers().join(' ')).toMatch(/team/);
    expect(within(grid).getByText('Ada')).toBeInTheDocument();
    expect(within(grid).getByText('Linus')).toBeInTheDocument();
    expect(within(grid).getByText('Grace')).toBeInTheDocument();
    expect(screen.getByText(/3/, { selector: '.dt-statusbar strong' })).toBeInTheDocument();
  });

  it('filters rows with the search box', () => {
    const { grid } = setup();
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search rows' }), {
      target: { value: 'helsinki' },
    });
    expect(within(grid).queryByText('Ada')).not.toBeInTheDocument();
    expect(within(grid).getByText('Linus')).toBeInTheDocument();
  });

  it('hides and shows a column from the field panel, with undo', () => {
    const { headers } = setup();
    const fields = screen.getByRole('complementary', { name: 'Fields' });
    const toggle = within(fields).getByRole('checkbox', { name: 'Show name' });
    expect(toggle).toBeChecked();
    fireEvent.click(toggle);
    expect(headers().some((text) => text.includes('name'))).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(headers().some((text) => text.includes('name'))).toBe(true);
  });

  it('expands a nested object into sub-columns', () => {
    const { grid, headers } = setup();
    const expand = within(grid).queryByRole('button', { name: /^Expand address/ });
    if (expand) fireEvent.click(expand);
    expect(headers().some((text) => text.includes('city'))).toBe(true);
    expect(within(grid).getByText('Helsinki')).toBeInTheDocument();
  });

  it('groups rows by a field', () => {
    const { grid } = setup();
    const fields = screen.getByRole('complementary', { name: 'Fields' });
    fireEvent.click(within(fields).getByRole('button', { name: 'Group by team' }));
    const groups = grid.querySelectorAll('.dt-group-row');
    expect(groups).toHaveLength(2);
    expect(groups[0]?.textContent).toMatch(/core/);
    expect(groups[0]?.querySelector('.dt-group-count')?.textContent).toBe('2');
    expect(screen.getByRole('button', { name: 'Stop grouping by team' })).toBeInTheDocument();
  });

  it('splits rows on an array', () => {
    const { grid } = setup();
    const fields = screen.getByRole('complementary', { name: 'Fields' });
    fireEvent.click(within(fields).getByRole('button', { name: 'Split rows on tags' }));
    const text = rowsText(grid).join('\n');
    expect(text).toMatch(/math/);
    expect(text).toMatch(/engines/);
    expect(grid.querySelectorAll('.dt-rownum-sub').length).toBeGreaterThan(0);
  });

  it('marks the fields a split row shares with the row above, objects included', () => {
    const { grid, headers } = setup();
    const fields = screen.getByRole('complementary', { name: 'Fields' });
    fireEvent.click(within(fields).getByRole('button', { name: 'Split rows on tags' }));
    const second = grid.querySelectorAll('.dt-row')[1] as HTMLElement;
    const cell = (name: string) =>
      second.querySelector(
        `[aria-colindex="${headers().findIndex((text) => text.includes(name)) + 1}"]`,
      );
    expect(cell('address')?.querySelector('.dt-ditto')).not.toBeNull();
    expect(cell('name')?.querySelector('.dt-ditto')).not.toBeNull();
    expect(cell('tags')?.textContent).toBe('engines');
  });

  it('applies a values filter from the filter editor', () => {
    const { grid } = setup();
    const fields = screen.getByRole('complementary', { name: 'Fields' });
    fireEvent.click(within(fields).getByRole('button', { name: 'Filter team' }));
    const values = screen.getByRole('group', { name: 'Values' });
    fireEvent.click(within(values).getByRole('checkbox', { name: /kernel/ }));
    expect(within(grid).getByText('Linus')).toBeInTheDocument();
    expect(within(grid).queryByText('Ada')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'Exclude' }));
    expect(within(grid).queryByText('Linus')).not.toBeInTheDocument();
    expect(within(grid).getByText('Ada')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Remove filter' })).toBeInTheDocument();
  });

  it('opens the command palette with ⌘K and runs a command', () => {
    const { container, headers } = setup();
    const root = container.querySelector('.ditto') as HTMLElement;
    fireEvent.keyDown(root, { key: 'k', metaKey: true });
    const dialog = screen.getByRole('dialog');
    const input = within(dialog).getByRole('combobox');
    fireEvent.change(input, { target: { value: 'hide name' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(headers().some((text) => text.includes('name'))).toBe(false);
  });

  it('inspects a record on double click', () => {
    const { grid } = setup();
    const row = within(grid).getByText('Linus').closest('[role="row"]') as HTMLElement;
    fireEvent.doubleClick(row);
    const inspector = screen.getByRole('complementary', { name: /inspector/i });
    expect(within(inspector).getByText('Helsinki')).toBeInTheDocument();
  });

  it('compares selected rows and hides columns where they agree', () => {
    const { grid, headers } = setup();
    const gutters = grid.querySelectorAll<HTMLElement>('.dt-gutter');
    fireEvent.click(gutters[0] as HTMLElement);
    fireEvent.click(gutters[2] as HTMLElement);
    fireEvent.click(screen.getByRole('button', { name: /Compare/ }));
    expect(within(grid).queryByText('Linus')).not.toBeInTheDocument();
    expect(headers().some((text) => text.includes('team'))).toBe(false);
    expect(headers().some((text) => text.includes('name'))).toBe(true);
    expect(screen.getByText(/Comparing 2 rows/)).toBeInTheDocument();
  });

  it('reports view changes', () => {
    const { onViewChange } = setup();
    act(() => {
      fireEvent.change(screen.getByRole('searchbox', { name: 'Search rows' }), {
        target: { value: 'ada' },
      });
    });
    expect(onViewChange).toHaveBeenLastCalledWith(expect.objectContaining({ search: 'ada' }));
  });
});
