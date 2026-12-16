import { describe, expect, it } from 'vitest';
import {
  formatTableCell,
  getTableColumnFormatProps,
  TABLE_FORMATTER_BOUNDARIES,
} from '../../../../src/components/table/columnFormatters';

describe('table column formatter contract (P4-03 / P4-08)', () => {
  it('right-aligns numbers with tabular-nums and handles empty/invalid values', () => {
    expect(formatTableCell(42, { kind: 'number' })).toEqual({
      text: '42',
      className: 'ds-tabular-nums',
      align: 'right',
    });
    expect(formatTableCell(null, { kind: 'number', emptyText: '-' })).toEqual({
      text: '-',
      className: 'ds-tabular-nums',
      align: 'right',
    });
    expect(formatTableCell(Number.NaN, { kind: 'number' })).toEqual({
      text: '-',
      className: 'ds-tabular-nums',
      align: 'right',
    });
    expect(getTableColumnFormatProps({ kind: 'number' })).toEqual({
      align: 'right',
      className: 'ds-table-numeric',
    });
  });

  it('uses mono/id tokens for identifiers and tabular-nums for datetimes', () => {
    expect(formatTableCell('550e8400-e29b-41d4-a716-446655440000', { kind: 'identifier' })).toEqual(
      {
        text: '550e8400-e29b-41d4-a716-446655440000',
        className: 'ds-mono ds-id',
      },
    );
    expect(formatTableCell('2026-12-15T10:00:00Z', { kind: 'datetime' }).className).toBe(
      'ds-tabular-nums',
    );
    expect(
      formatTableCell(new Date('2026-12-15T10:00:00Z'), { kind: 'datetime' }).text,
    ).toBeTruthy();
    expect(formatTableCell('', { kind: 'datetime' })).toEqual({
      text: '-',
      className: 'ds-tabular-nums',
    });
    expect(formatTableCell('not-a-date', { kind: 'datetime' })).toEqual({ text: 'not-a-date' });
    expect(formatTableCell('', { kind: 'identifier' })).toEqual({ text: '-' });
  });

  it('keeps plain text values unmodified and documents status/action boundaries', () => {
    expect(formatTableCell('hello', { kind: 'text' })).toEqual({ text: 'hello' });
    expect(getTableColumnFormatProps({ kind: 'text' })).toEqual({});
    expect(TABLE_FORMATTER_BOUNDARIES.status).toContain('Status');
    expect(TABLE_FORMATTER_BOUNDARIES.actions).toContain('action');
  });
});
