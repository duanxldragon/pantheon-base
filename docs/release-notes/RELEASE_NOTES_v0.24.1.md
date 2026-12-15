# Pantheon Base v0.24.1

- Fix GraphStage `fitView` padding to use a percentage value (`'5%'`) accepted by React Flow v13, so fitted nodes keep a visible margin and outermost source/target handles are no longer clipped at the canvas edge.
- Auto-fit GraphStage when layered node positions change (for example after connecting or deleting a dependency), while data-only node updates keep the current viewport/pan/zoom.
- Add fit-view regression tests and keep all GraphStage public types, dependencies and consumer contracts unchanged.

Upgrade through the verified Foundation assets. See the [release notes](../../.harness/evidence/2026-12-15-base-graphstage-fit-view/notes/release-notes.md), [upgrade notes](../../.harness/evidence/2026-12-15-base-graphstage-fit-view/notes/upgrade-notes.md) and [consumer impact](../../.harness/evidence/2026-12-15-base-graphstage-fit-view/notes/consumer-impact.md).
