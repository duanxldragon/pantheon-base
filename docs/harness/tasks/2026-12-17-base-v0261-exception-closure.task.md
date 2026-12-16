# Task Packet: 2026-12-17-base-v0261-exception-closure

Close the explicitly retained pre-existing exceptions from Base `pantheon-base-v0.26.0` governance (status-color contrast advisories and stale `theme-baseline` login snapshots) and publish patch Foundation release `pantheon-base-v0.26.1`.

## Goal

Resolve the 36 historical status-color contrast advisories via accessible Light/Dark semantic primitive mapping and a hard-blocking contrast gate, refresh the four `theme-baseline` login snapshots for the current login UI and verify Playwright 4/4, then publish `pantheon-base-v0.26.1` with four checksum-valid assets, successful Release Gate and SonarCloud main OK.

## Primary Layer

platform

## Dependency Layers

- `platform`: shared design tokens, contrast gate, visual snapshots, Foundation version/release metadata.
- `business/*`: downstream Ops consumption of v0.26.1 and Ops business locale fix tracked separately.

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Owner Layer: platform
- Coverage Dimensions:
  - behaviour
  - maintainability
  - method-health

## Contract Anchors

- `docs/architecture/ui-accessibility.md`
- `docs/designs/FOUNDATION_RELEASE_MODEL.md`
- `docs/VERSION_MANAGEMENT_GUIDE.md`

## Scope

### In

- Map Light status semantic foregrounds to `green-700` / `orange-700` / `red-700` / `info-700` and Dark to `green-400` / `orange-500` / `red-400` / `info-400`; keep soft background hue semantics; regenerate `tokens.generated.css`.
- Make all 15 contrast pairs × 4 brand themes × Light/Dark hard blocking in `check-contrast.mjs`; remove advisory exception; add unit coverage and update `docs/architecture/ui-accessibility.md`.
- Refresh four `theme-baseline` login snapshots to the current login UI and verify Playwright comparison passes 4/4.
- Prepare v0.26.1 version/release notes/CHANGELOG/indexes/cut notes, merge via PR with green checks, wait Release Gate on main, tag and publish four checksum-valid assets via Foundation Release Cut, verify SonarCloud main QG OK / unresolved 0.
- After publication, update final governance reports/README/STATUS/evidence to record the resolved exceptions and release facts.

### Out

- Backend, API, permission, menu, audit, i18n or theme-runtime behavior changes.
- Ops business locale fixes (tracked in Ops follow-up task) and editing v0.26.0 published assets/history.
- Blindly editing unrelated visual baselines or weakening gates.

## Expected Files

### Create

- `docs/release-notes/RELEASE_NOTES_v0.26.1.md`
- `.harness/tasks/2026-12-17-base-v0261-exception-closure/manifest.json`
- `docs/harness/tasks/2026-12-17-base-v0261-exception-closure.task.md`
- `.harness/evidence/2026-12-17-base-v0261-exception-closure/{summary.md,commands.json,review.md}`
- `.harness/evidence/2026-12-17-base-v0261-exception-closure/notes/{release-notes,upgrade-notes,consumer-impact}.md`

### Modify

- `frontend/src/core/theme/tokens/primitive/color.ts`
- `frontend/src/core/theme/tokens/semantic/light.ts` / `dark.ts`
- `frontend/src/core/theme/tokens/tokens.generated.css`
- `frontend/scripts/check-contrast.mjs`
- `frontend/tests/unit/core/theme/tokens.test.ts`
- `frontend/tests/visual/theme-baseline.spec.ts-snapshots/login-theme-*-win32.png`
- `docs/architecture/ui-accessibility.md`
- `VERSION`、`CHANGELOG.md`、`docs/release-notes/README.md` / `README.en.md`
- `README.md` / `README.en.md`、`docs/README.md` / `docs/README.en.md`
- `.harness/STATUS.md`、`.harness/TASK_INDEX.md`、report addenda under `docs/reports/frontend-directory-governance/`

### Do Not Touch

- Published v0.26.0 tag/assets and frozen historical release notes
- Backend/runtime source outside token/contrast/snapshot/docs/release metadata
- Ops product source in Base PR (Ops fix delivered via Ops PR)

## Implementation Notes

- Contrast ratios verified with WCAG relative luminance and alpha compositing: Light panel statuses 5.42–5.58:1, soft-bg 4.76–4.87:1; Dark panel 6.04–6.75:1, soft-bg 4.77–4.96:1.
- `theme-baseline` snapshots refreshed with Playwright `--update-snapshots` after reviewing intentional login UI copy/layout difference; rerun without update passes 4/4.
- SemVer: patch `0.26.1`; release line remains `release/0.26`; no API/database/permission/menu/i18n contract changes.

## Verification Plan

- frontend: tokens:generate/check, check:contrast (120 PASS/0 advisory), strict design-token gate, architecture gate, type-check, lint, build (prebuild gates), token unit test, theme-baseline Playwright comparison 4/4.
- root: docs frontmatter/docs links/inventory/encoding/structure/task packet/evidence/review/foundation-release tests/git diff --check.
- release: PR required checks; Release Gate Summary on merge commit; annotated tag `pantheon-base-v0.26.1`; Foundation Release Cut four checksum-valid assets; SonarCloud main analysis revision QG OK / unresolved 0.

## Acceptance Criteria

- A1 120 contrast checks hard-blocking PASS / 0 advisory; token unit/build gates green.
- A2 theme-baseline snapshots refreshed and 4/4 baseline pass.
- A3 v0.26.1 metadata/release notes/cut notes consistent; README/docs truthful pre-publication then closure-updated.
- A4 extra checks green on PR; Release Gate success; annotated tag; four checksum-valid assets; SonarCloud main OK/0.
- A5 evidence summary/commands/review complete; no secrets/unrelated changes; follow-up Ops consumption/locale fix recorded.

## Linkage

- Task ID: `2026-12-17-base-v0261-exception-closure`
- Task Manifest: `.harness/tasks/2026-12-17-base-v0261-exception-closure/manifest.json`
- OpenSpec Change: none
- Superpowers Plan: none
- Evidence Directory: `.harness/evidence/2026-12-17-base-v0261-exception-closure/`
- Review File: `.harness/evidence/2026-12-17-base-v0261-exception-closure/review.md`
- Plan References: `docs/architecture/ui-accessibility.md`, `docs/designs/FOUNDATION_RELEASE_MODEL.md`

## Evidence Required

- Release metadata consistency checks, contrast/theme-baseline verification output, PR/Release Gate/asset checksum/tag/SonarCloud proof, independent review and closure addendum.

## Human Gates

- Maintainer instruction: handle the explicitly retained pre-existing exceptions from the frontend directory convergence and Design System governance acceptance.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Implementation complete
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
- [x] STATUS/TASK_INDEX refreshed
- [x] v0.26.1 tag and four official assets published
- [x] Final reports/README closure updated with publication facts and Ops consumption
