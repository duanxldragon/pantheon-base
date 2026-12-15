import { describe, expect, it } from 'vitest';
import { layoutGraph } from '@/components/graph/layout';
import type { GraphStageEdge, GraphStageNode } from '@/components/graph/types';

function node(id: string): GraphStageNode {
  return { id, data: { title: id } };
}

function edge(source: string, target: string): GraphStageEdge {
  return { id: `${source}->${target}`, source, target };
}

describe('GraphStage layered layout', () => {
  it('places dependencies left-to-right and keeps siblings on the same rank', () => {
    const result = layoutGraph(
      [node('a'), node('b'), node('c')],
      [edge('a', 'b'), edge('a', 'c')],
      { direction: 'LR', nodeWidth: 240, nodeHeight: 96 },
    );

    const byId = new Map(result.nodes.map((item) => [item.id, item]));
    const a = byId.get('a')!;
    const b = byId.get('b')!;
    const c = byId.get('c')!;

    expect(a.position!.x).toBeLessThan(b.position!.x);
    expect(a.position!.x).toBeLessThan(c.position!.x);
    expect(b.position!.x).toBe(c.position!.x);
    expect(result.width).toBeGreaterThan(0);
    expect(result.height).toBeGreaterThan(0);
  });

  it('ignores dangling and self edges instead of failing', () => {
    const result = layoutGraph(
      [node('a'), node('b')],
      [edge('a', 'missing'), edge('a', 'a'), edge('a', 'b')],
      { direction: 'TB' },
    );

    expect(result.nodes).toHaveLength(2);
    expect(result.nodes.every((item) => item.position)).toBe(true);
  });

  it('returns an empty result for an empty graph', () => {
    expect(layoutGraph([], [])).toEqual({ nodes: [], width: 0, height: 0 });
  });
});
