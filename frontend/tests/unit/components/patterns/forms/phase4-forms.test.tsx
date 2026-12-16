import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import FormField from '../../../../../src/components/patterns/forms/FormField';
import FormGrid from '../../../../../src/components/patterns/forms/FormGrid';
import FormChangeSummary from '../../../../../src/components/patterns/forms/FormChangeSummary';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) =>
      ({
        'common.detail': 'Details',
        'common.noData': 'No data',
      })[key] ?? key,
  }),
}));

afterEach(() => {
  cleanup();
});

describe('Phase 4 form primitives (P4-05 / P4-06)', () => {
  it('forwards placeholder to a child control only when it has none', () => {
    const { rerender } = render(
      <FormField label="Name" placeholder="Enter name">
        <input />
      </FormField>,
    );
    expect(screen.getByLabelText('Name').getAttribute('placeholder')).toBe('Enter name');
    rerender(
      <FormField label="Name" placeholder="Fallback">
        <input placeholder="Own placeholder" />
      </FormField>,
    );
    expect(screen.getByLabelText('Name').getAttribute('placeholder')).toBe('Own placeholder');
  });

  it('keeps label/control association when explicit FormField id and child id both exist', () => {
    render(
      <FormField label="Explicit" id="explicit-id">
        <input id="child-id" />
      </FormField>,
    );
    const label = document.querySelector('label.ds-form-field__label') as HTMLLabelElement;
    expect(label.htmlFor).toBe('explicit-id');
    expect(document.getElementById('explicit-id')).not.toBeNull();
    expect(document.getElementById('child-id')).toBeNull();
  });

  it('renders FormGrid with desktop columns and responsive stylesheet contract', () => {
    const { container } = render(
      <FormGrid columns={3}>
        <div>a</div>
        <div>b</div>
        <div>c</div>
      </FormGrid>,
    );
    const grid = container.querySelector('.ds-form-grid');
    expect(grid?.className).toContain('ds-form-grid--cols-3');
    expect(grid?.getAttribute('data-form-columns')).toBe('3');
    const css = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/patterns/forms/form-grid.css'),
      'utf8',
    );
    expect(css).toContain('@media (max-width: 1280px)');
    expect(css).toContain('@media (max-width: 768px)');
    expect(css).toContain('repeat(2, minmax(0, 1fr))');
    expect(css).toContain('var(--p-space-4)');
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}/);
    expect(css).not.toContain('!important');
  });

  it('renders change summary before/after pairs with screen-reader labels and empty state', () => {
    const { rerender, container } = render(
      <FormChangeSummary
        title="Changes"
        beforeLabel="Before"
        afterLabel="After"
        items={[
          { key: 'replicas', label: 'Replicas', before: '2', after: '3' },
          { key: 'image', label: 'Image', after: 'v2' },
        ]}
      />,
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Changes' })).toBeTruthy();
    expect(screen.getByText('Replicas')).toBeTruthy();
    expect(screen.getAllByText('Before')).toHaveLength(1);
    expect(screen.getAllByText('After')).toHaveLength(2);
    expect(screen.getByText('2')).toBeTruthy();
    expect(screen.getByText('3')).toBeTruthy();
    expect(screen.getByText('v2')).toBeTruthy();
    rerender(
      <FormChangeSummary
        items={[]}
        headingLevel="h2"
        title="Review"
        beforeLabel="Before"
        afterLabel="After"
        ariaLabel="Change review"
      />,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Review' })).toBeTruthy();
    const emptySummary = container.querySelector('.ds-change-summary__empty');
    expect(emptySummary?.textContent).toBe('No data');
    expect(emptySummary?.tagName).toBe('OUTPUT');
    expect(screen.getByRole('status').textContent).toBe('No data');
    expect(container.querySelector('.ds-change-summary')?.getAttribute('aria-label')).toBe(
      'Change review',
    );
  });
});
