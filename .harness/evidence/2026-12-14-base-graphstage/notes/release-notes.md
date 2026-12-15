Pantheon Base v0.24.0 adds the shared GraphStage graph foundation for operational workbenches.

- GraphStage: viewport, zoom/pan/fit, HTML nodes and SVG edges, selection, drag-to-connect, edge delete, layered dagre layout, toolbar, legend, inspector slot, read-only mode, empty/error slots and keyboard focus.
- Graph tokens: a new `--graph-*` family derived from the existing theme tokens, so light and dark modes stay consistent.
- Dependencies: `@xyflow/react@13.1.0` and `@dagrejs/dagre@3.1.5`, both MIT and pinned exactly. Positions are view state only; the stage does not persist layout.
- Boundary: Base owns the canvas primitives; consumers own node data, edge semantics, status labels and inspector forms. No deploy, K8s or ArgoCD business logic is in Base.
- Also includes the `klauspost/compress` security bump for GHSA-fpmh-frq8-7rj8.
