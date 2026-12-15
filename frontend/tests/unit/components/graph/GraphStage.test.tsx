import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import GraphStage from '@/components/graph/GraphStage';
import type { GraphStageLabels } from '@/components/graph/types';

beforeAll(() => {
  if (typeof globalThis.ResizeObserver === 'undefined') {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;
  }
});

afterEach(() => {
  cleanup();
});

const labels: GraphStageLabels = {
  ariaLabel: 'graph stage',
  empty: 'No nodes yet',
  error: 'Graph failed',
  fitView: 'Fit view',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  zoomLevel: (percent) => `${percent}%`,
};

describe('GraphStage', () => {
  it('renders the injected empty state without a business dependency', () => {
    render(<GraphStage nodes={[]} edges={[]} labels={labels} />);

    expect(screen.getByRole('application', { name: 'graph stage' })).toBeTruthy();
    expect(screen.getByText('No nodes yet')).toBeTruthy();
  });

  it('renders an injected error above an empty graph', () => {
    render(<GraphStage nodes={[]} edges={[]} labels={labels} error="boom" />);

    expect(screen.getByRole('alert').textContent).toBe('boom');
  });

  it('mounts the React Flow canvas for a non-empty graph', async () => {
    const rectSpy = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: 800,
      bottom: 600,
      width: 800,
      height: 600,
      toJSON: () => ({}),
    } as DOMRect);

    const { container } = render(
      <GraphStage
        nodes={[
          { id: 'a', data: { title: 'A' } },
          { id: 'b', data: { title: 'B' } },
        ]}
        edges={[{ id: 'a->b', source: 'a', target: 'b' }]}
        labels={labels}
      />,
    );

    await waitFor(() => expect(container.querySelector('.react-flow')).not.toBeNull());
    rectSpy.mockRestore();
  });
});
