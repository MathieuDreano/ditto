import { JsonParseError } from '@mdreano/ditto-core';
import { describe, expect, it } from 'vitest';
import { makeExcerpt } from './components/ErrorCard';
import {
  baseName,
  formatBytes,
  nameFromUrl,
  pickerRoots,
  processText,
  rootLabel,
  toLoadError,
} from './data';

describe('processText', () => {
  it('finds the rows and infers their schema', () => {
    const { dataset } = processText('{"meta":{"n":2},"items":[{"a":1},{"a":2,"b":"x"}]}');
    expect(dataset.root.path).toEqual(['items']);
    expect(dataset.rows).toHaveLength(2);
    expect(dataset.schema.root.children.map((child) => child.key)).toEqual(['a', 'b']);
    expect(dataset.fingerprint).toContain('items');
  });

  it('reads NDJSON', () => {
    const { dataset } = processText('{"a":1}\n{"a":2}\n');
    expect(dataset.format).toBe('ndjson');
    expect(dataset.rows).toHaveLength(2);
  });

  it('switches root', () => {
    const text = '{"users":[{"id":1},{"id":2},{"id":3}],"teams":[{"id":"t"}]}';
    expect(processText(text).dataset.root.path).toEqual(['users']);
    const teams = processText(text, 'array:teams').dataset;
    expect(teams.root.path).toEqual(['teams']);
    expect(teams.rows).toEqual([{ id: 't' }]);
  });

  it('gives the same fingerprint to documents of the same shape', () => {
    const a = processText('[{"id":1,"name":"a"}]').dataset.fingerprint;
    const b = processText('[{"id":7,"name":"b"},{"id":8,"name":"c"}]').dataset.fingerprint;
    const c = processText('[{"sku":"x"}]').dataset.fingerprint;
    expect(a).toBe(b);
    expect(a).not.toBe(c);
  });

  it('rejects empty and invalid documents with a position', () => {
    expect(() => processText('  ')).toThrow(/empty/);
    expect(() => processText('[{"a":1},\n{"a":}]')).toThrow(JsonParseError);
    try {
      processText('[{"a":1},\n{"a":}]');
    } catch (error) {
      expect(toLoadError(error).line).toBe(2);
    }
  });
});

describe('helpers', () => {
  it('labels roots', () => {
    const { dataset } = processText('{"data":{"users":[{"id":1},{"id":2}]}}');
    expect(rootLabel(dataset.root)).toBe('data.users · 2 rows');
    expect(pickerRoots(dataset.roots)[0]).toBe(dataset.root);
  });

  it('formats sizes and names', () => {
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(1536)).toBe('1.5 KB');
    expect(formatBytes(25 * 1024 * 1024)).toBe('25 MB');
    expect(baseName('orders 2024.ndjson.gz')).toBe('orders-2024');
    expect(nameFromUrl('https://api.example.com/v2/users.json?page=1')).toBe('users.json');
    expect(nameFromUrl('https://api.example.com/')).toBe('api.example.com');
  });

  it('extracts the lines around a parse error', () => {
    const excerpt = makeExcerpt('[\n  {"a": 1},\n  {"a": },\n  {"a": 3}\n]', 3, 9);
    expect(excerpt.lines.map((line) => line.number)).toEqual([1, 2, 3, 4]);
    expect(excerpt.column).toBe(9);
    const long = makeExcerpt(`[${'1,'.repeat(500)}x]`, 1, 1002);
    expect(long.lines[0]?.text.startsWith('…')).toBe(true);
    expect(long.lines[0]?.text[long.column! - 1]).toBe('x');
  });
});
