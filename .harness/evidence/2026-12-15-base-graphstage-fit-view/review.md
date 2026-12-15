# Review: 2026-12-15-base-graphstage-fit-view

Independent findings-first L2 review by a dedicated read-only reviewer subagent (`ses_d88fb213affe9vcGulR6k0FzH1`) on branch `codex/base-graphstage-fit-view` against task acceptance A1–A5 and the Foundation patch-release boundary. Scope: `frontend/src/components/graph/GraphStage.tsx`, new `GraphStage.fit.test.tsx`, version/release materials, and task evidence.

## Findings & Resolutions

### P0

- None.

### P1 — Gate/completeness

1. **Evidence/review/release checklist not yet closed.** Resolved for review/evidence closeout: this review artifact and final `check:harness-evidence` / `check:harness-review` results are recorded; task manifest remains `in-progress` and release/Ops checklist items stay open until `pantheon-base-v0.24.1` is published and consumed. **A5 (publication + 4 assets + Ops workaround removal) remains an explicit post-merge release gate**, not a code defect.

### P2 — addressed before merge

2. **Controlled `layout="none"` drag-stop could auto-refit after parent position persistence.** Resolved: `handleNodeDragStop` records the resulting position signature; the auto-fit effect skips that drag-originated signature so dropping a node does not zoom/jump the viewport. Separated ResizeObserver handling from layout-change fit to avoid observer re-creation on each layout change and duplicate fit callbacks.
3. **Layout signature order/delimiter sensitivity.** Resolved: `buildLayoutSignature` sorts nodes by id and JSON-encodes `[id, x, y]`; array reordering no longer triggers refit and delimiter collisions are avoided.
4. **Missing layered dagre re-layout coverage.** Resolved: added a `layout="layered"` unit case that verifies no refit on data-only update and refit when connecting an edge changes dagre node positions.
5. **`fitView={false}` test could pass before ready.** Resolved: test now waits for the `.react-flow` canvas mount, then rerenders with changed positions and asserts no `fitView` call.
6. **Global stubs/spy cleanup fragility.** Resolved: `ResizeObserver`/`requestAnimationFrame`/`cancelAnimationFrame` are stubbed per test with `vi.unstubAllGlobals()` and `vi.restoreAllMocks()` in `afterEach`; mocks reset in `beforeEach`.
7. **Release materials consistency.** Verified `VERSION` = `0.24.1`, `CHANGELOG.md`, both release-note index files, `RELEASE_NOTES_v0.24.1.md`, and three release notes files are consistent; no package/lock/API/backend/Ops changes.
8. **English release-notes index updated.** Added v0.24.1 row to `docs/release-notes/README.en.md` (keeps prior v0.24.0 omission only as historical row untouched).
9. **Base-side rendered visual evidence.** Deferred intentionally: real product-route handle/margin screenshots are captured in Ops consumption (deploy template canvas); Base patch evidence relies on unit assertion of `padding: '5%'` and Ops product smoke; recorded as documented gap.

### Nits

- Consumer-impact wording corrected to "no longer trigger a refit".
- Existing `check-method-consumption` sourceCommit pin mismatch is recorded as a pre-existing gap; receipt/pin was not modified.

## Verified Positives

- `FIT_VIEW_OPTIONS` uses percentage padding `'5%'` for toolbar, `fitViewOptions`, resize fit and auto-fit effect; numeric-number-as-pixels bug is removed.
- Auto-fit depends on sorted position signature excluding node data; pan/zoom is preserved on label/data updates; empty, not-ready, error, `fitView=false`, read-only, connect and drag-stop paths are preserved.
- No Ops sources, backend, database, permission, menu, i18n, audit or dependency changes; Base/Ops boundary maintained.
- Local verification on final code documented in `commands.json` (type-check, lint, graph tests, full unit, build, build:lib, foundation-release tests, runtime-evidence check).

## Verdict on Acceptance Criteria

- **A1 — PASS (rendered product confirmation in Ops):** percentage padding applied everywhere fitView is invoked.
- **A2 — PASS:** refit on position/dagre change, no refit on data-only or drag-originated position update; covered by unit tests.
- **A3 — PASS:** `fitView=false`, empty/error/read-only/drag paths preserved; strengthened test coverage.
- **A4 — PASS:** type-check/lint/graph tests/full unit/build/build:lib pass.
- **A5 — Pending release execution:** patch release `pantheon-base-v0.24.1` and Ops workaround removal are executed after PR merge/release gate.

## Verdict

Approved with documented P2 follow-up (rendered Ops confirmation and A5 release execution pending); no open P0/P1 code defects.

## Machine Readable

```json
{
  "taskId": "2026-12-15-base-graphstage-fit-view",
  "reviewer": "independent read-only general subagent (ses_d88fb213affe9vcGulR6k0FzH1)",
  "verdict": "approved with documented P2 follow-up",
  "scope": "GraphStage fitView percentage padding and layout-signature auto-fit; drag-stop suppression; unit tests; v0.24.1 release prep.",
  "findings": [
    {
      "severity": "P1",
      "status": "open-release-gate",
      "summary": "Evidence closeout and v0.24.1 publication/Ops consumption pending post-merge release gate"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Drag-stop auto-fit suppression, sorted robust layout signature, layered test, stronger fitView=false test, proper mock cleanup, README.en row, wording"
    },
    {
      "severity": "P2",
      "status": "documented-gap",
      "summary": "Rendered product-route handle/margin screenshots deferred to Ops consumption"
    }
  ],
  "linkage": {
    "taskManifest": ".harness/tasks/2026-12-15-base-graphstage-fit-view/manifest.json",
    "taskDoc": "docs/harness/tasks/2026-12-15-base-graphstage-fit-view.task.md",
    "evidence": ".harness/evidence/2026-12-15-base-graphstage-fit-view/commands.json",
    "reviewFile": ".harness/evidence/2026-12-15-base-graphstage-fit-view/review.md",
    "changeRef": "none",
    "planRefs": [
      "docs/designs/FRONTEND_COMPONENT_PLAN.md",
      "docs/designs/FOUNDATION_RELEASE_MODEL.md"
    ]
  }
}
```
