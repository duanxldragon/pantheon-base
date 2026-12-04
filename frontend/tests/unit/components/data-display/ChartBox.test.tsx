import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ChartBox from '../../../../src/components/data-display/ChartBox';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

afterEach(() => {
  cleanup();
});

describe('ChartBox', () => {
  it('renders loading state when loading is true', () => {
    const { container } = render(<ChartBox loading option={{ series: [] }} />);
    expect(container.querySelector('.page-loading')).not.toBeNull();
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('renders empty state when empty is true or option is missing', () => {
    const { rerender, container } = render(<ChartBox empty option={{ series: [] }} />);
    expect(container.querySelector('.page-empty')).not.toBeNull();
    expect(screen.queryByRole('img')).toBeNull();

    rerender(<ChartBox option={null} emptyDescription="No metrics" />);
    expect(screen.getByText('No metrics')).toBeTruthy();
  });

  it('renders accessible keyboard-focusable chart container with summary', () => {
    render(
      <ChartBox
        option={{ series: [{ type: 'line', data: [1, 2, 3] }] }}
        height={320}
        ariaLabel="CPU usage trend"
        summary="Peak CPU was 82 percent"
      />,
    );

    const chart = screen.getByRole('img', { name: 'CPU usage trend' });
    expect(chart.getAttribute('tabindex')).toBe('0');
    expect(chart.style.height).toBe('320px');
    expect(screen.getByText('Peak CPU was 82 percent')).toBeTruthy();
  });
});
