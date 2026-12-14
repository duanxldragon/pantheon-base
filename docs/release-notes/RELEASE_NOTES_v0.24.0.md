# Pantheon Base v0.24.0

- Add the shared `GraphStage` graph foundation: viewport, zoom/pan/fit, HTML node and SVG edge primitives, selection, drag-to-connect, edge delete, layered dagre layout, toolbar, legend, inspector slot, read-only mode, empty/error slots and keyboard focus. Business modules provide nodes, edges, status labels and inspector forms; Base contains no deploy/K8s/ArgoCD logic.
- Add the `--graph-*` token family so graph surfaces follow the existing light/dark theme tokens. GraphStage uses `@xyflow/react@13.1.0` (MIT) and `@dagrejs/dagre@3.1.5` (MIT); positions are view state and are not persisted.
- Include the `klauspost/compress` security bump for GHSA-fpmh-frq8-7rj8.

Upgrade through the verified Foundation assets. See the [upgrade notes](../../.harness/evidence/2026-12-14-base-graphstage/notes/upgrade-notes.md) and [consumer impact](../../.harness/evidence/2026-12-14-base-graphstage/notes/consumer-impact.md).
