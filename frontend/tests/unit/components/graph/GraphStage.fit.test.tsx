import { cleanup, render, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import GraphStage from '@/components/graph/GraphStage';
import type { GraphStageLabels, GraphStageNode } from '@/components/graph/types';

const mocks = vi.hoisted(() => {
  const fitView = vi.fn(() => Promise.resolve(true));
  const zoomIn = vi.fn();
  const zoomOut = vi.fn();
  return { fitView, zoomIn, zoomOut, api: { fitView, zoomIn, zoomOut } };
});

vi.mock('@xyflow/react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@xyflow/react')>();
  return {
    ...actual,
    useReactFlow: () => mocks.api,
  };
});

beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    callback(0);
    return 1;
  });
  vi.stubGlobal('cancelAnimationFrame', vi.fn());
  mocks.fitView.mockImplementation(() => Promise.resolve(true));
  mocks.fitView.mockClear();
  mocks.zoomIn.mockClear();
  mocks.zoomOut.mockClear();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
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

const rectSpy = () =>
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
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

const node = (id: string, title: string, x = 0, y = 0): GraphStageNode => ({
  id,
  data: { title },
  position: { x, y },
});

describe('GraphStage fit viewport', () => {
  it('uses percentage padding and refits when layout positions change', async () => {
    rectSpy();
    const nodeA = node('a', 'A', 0, 0);
    const nodeB = node('b', 'B', 120, 0);
    const { rerender } = render(
      <GraphStage nodes={[nodeA, nodeB]} edges={[]} labels={labels} layout="none" fitView />,
    );

    await waitFor(() => expect(mocks.fitView).toHaveBeenCalledTimes(1));
    expect(mocks.fitView).toHaveBeenCalledWith(
      expect.objectContaining({ padding: '5%', minZoom: 0.6, duration: 160 }),
    );

    mocks.fitView.mockClear();
    rerender(
      <GraphStage
        nodes={[nodeA, { ...nodeB, data: { title: 'B renamed' } }]}
        edges={[]}
        labels={labels}
        layout="none"
        fitView
      />,
    );
    expect(mocks.fitView).not.toHaveBeenCalled();

    rerender(
      <GraphStage
        nodes={[nodeA, { ...nodeB, position: { x: 160, y: 20 } }]}
        edges={[]}
        labels={labels}
        layout="none"
        fitView
      />,
    );
    await waitFor(() => expect(mocks.fitView).toHaveBeenCalledTimes(1));
    expect(mocks.fitView).toHaveBeenCalledWith(
      expect.objectContaining({ padding: '5%', minZoom: 0.6, duration: 160 }),
    );
  });

  it('refits when layered dagre layout moves nodes after connecting an edge', async () => {
    rectSpy();
    const nodeA = node('a', 'A');
    const nodeB = node('b', 'B');
    const { rerender } = render(
      <GraphStage nodes={[nodeA, nodeB]} edges={[]} labels={labels} layout="layered" />,
    );

    await waitFor(() => expect(mocks.fitView).toHaveBeenCalledTimes(1));
    mocks.fitView.mockClear();

    rerender(
      <GraphStage
        nodes={[{ ...nodeA, data: { title: 'A renamed' } }, nodeB]}
        edges={[]}
        labels={labels}
        layout="layered"
      />,
    );
    expect(mocks.fitView).not.toHaveBeenCalled();

    rerender(
      <GraphStage
        nodes={[nodeA, nodeB]}
        edges={[{ id: 'edge-a-b', source: 'a', target: 'b' }]}
        labels={labels}
        layout="layered"
      />,
    );
    await waitFor(() => expect(mocks.fitView).toHaveBeenCalledTimes(1));
    expect(mocks.fitView).toHaveBeenCalledWith(
      expect.objectContaining({ padding: '5%', minZoom: 0.6, duration: 160 }),
    );
  });

  it('does not auto-fit when fitView is disabled', async () => {
    rectSpy();
    const { container, rerender } = render(
      <GraphStage
        nodes={[{ id: 'a', data: { title: 'A' }, position: { x: 0, y: 0 } }]}
        edges={[]}
        labels={labels}
        layout="none"
        fitView={false}
      />,
    );

    await waitFor(() => expect(container.querySelector('.react-flow')).not.toBeNull());
    await Promise.resolve();
    rerender(
      <GraphStage
        nodes={[{ id: 'a', data: { title: 'A' }, position: { x: 120, y: 40 } }]}
        edges={[]}
        labels={labels}
        layout="none"
        fitView={false}
      />,
    );
    await Promise.resolve();
    expect(mocks.fitView).not.toHaveBeenCalled();
  });
});
