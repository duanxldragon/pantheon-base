Pantheon Base v0.24.1 is a patch release for the shared GraphStage foundation introduced in v0.24.0.

- Fix GraphStage fitView padding: pass `'5%'` instead of numeric `0.2`. In `@xyflow/react@13.1.0` numeric padding is parsed as pixels (`Math.floor(0.2) === 0`), which made fitted graphs touch the canvas edge and clipped the outermost source/target handles. The stage now keeps a visible margin around fitted nodes.
- Auto-fit when layered layout positions change: GraphStage tracks a viewport signature derived from node ids and positions, so dagre re-layering after connect/delete refits the viewport while data-only label updates keep the user's current pan/zoom.
- Add GraphStage fit-view regression tests for percentage padding, refit on position change, no refit on data-only change, and `fitView={false}`.
- No API, export, dependency, database, permission, menu, audit or i18n contract changes. This patch is a drop-in replacement for consumers of v0.24.0.
