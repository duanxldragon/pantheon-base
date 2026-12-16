# Task Packet: 2026-12-16-base-frontend-directory-governance

Frontend directory convergence and Design System governance (Base PR-0/1/2).

## Goal

Execute the Base side of the Pantheon frontend directory convergence task: audit and mapping (PR-0), migrate design tokens/utilities to core/theme and remove src/design-system (PR-1), add strict token/architecture governance gates and AI rules (PR-2), then prepare v0.26.0 release.

## Primary Layer

platform

## Dependency Layers

- `platform`: Base frontend theme/tokens, components governance, release manifest and CI gates.

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Owner Layer: platform
- Coverage Dimensions:
  - behaviour
  - maintainability
  - method-health

## Contract Anchors

- `docs/contracts/PLATFORM_CONTRACT.md`
- `docs/architecture/frontend-directory-governance/migration-mapping.md`

## Scope

### In

- PR-0 read-only inventory and migration mapping under `docs/architecture/frontend-directory-governance`.
- PR-1 move design-system tokens/utilities/index into `core/theme` and update source/scripts/tests/foundation-release/structure references.
- PR-2 strict design-token ratchet gate, frontend architecture gate, governance docs and AI rules.

### Out

- Rewriting theme provider/runtime, layout system, shared components or business pages.
- Changing token values or visual design intentionally.
- Ops directory migration before Base release.

## Expected Files

### Create

- `docs/architecture/frontend-directory-governance/*.md`
- `docs/architecture/*.md`
- `frontend/scripts/check-frontend-architecture.mjs`
- `frontend/config/design-token-baseline.json`
- `.harness/tasks/2026-12-16-base-frontend-directory-governance/manifest.json`
- `docs/harness/tasks/2026-12-16-base-frontend-directory-governance.task.md`
- `.harness/evidence/2026-12-16-base-frontend-directory-governance/summary.md`
- `.harness/evidence/2026-12-16-base-frontend-directory-governance/commands.json`
- `.harness/evidence/2026-12-16-base-frontend-directory-governance/review.md`

### Modify

- `frontend/src/core/theme/**`
- `frontend/src/index.css`
- `frontend/scripts/*.mjs`
- `frontend/tests/unit/core/theme/tokens.test.ts`
- `frontend/package.json`
- `scripts/foundation-release/*.mjs`
- `scripts/harness/check-structure-contract.mjs`
- `tests/scripts/foundation-release/*.test.mjs`
- `AGENTS.md`
- `CLAUDE.md`
- `docs/design-system/TOKEN_DICTIONARY.md`
- `docs/design-system/PHASE1_COMPLETION_REPORT.md`
- `docs/design-system/evidence/phase1/legacy-token-migration-report.md`

### Do Not Touch

- `frontend/src/components/**` except `graph-stage.css` canonical token review
- `frontend/src/modules/**`
- `backend/**`

## Implementation Notes

- Token values are moved without semantic edits; generated CSS regenerated with updated source comment only.
- `tokens/index.ts` is a barrel re-export to satisfy structure contract; implementation lives in `tokens/tokenSource.ts`.
- Legacy token/hardcoded findings are recorded in `frontend/config/design-token-baseline.json` (expires 2027-03-31); strict ratchet blocks new findings.

## Verification Plan

- Run Base frontend `tokens:check`, `check:design-tokens`, `check:frontend-architecture`, `check:contrast`, `check:ui-contract`, `type-check`, `lint`, `build`, targeted token unit test.
- Run `test:foundation-release`, `check:structure`, `check:docs-frontmatter`, `check:ui-tokens`, `check:harness-encoding`, harness task/evidence/review checks.

### Acceptance Criteria

- A1 PR-0 audit docs complete.
- A2 `src/design-system` removed; tokens/utilities under `core/theme`; all active paths updated.
- A3 All Base checks, build and foundation-release tests pass.
- A4 Governance docs + AGENTS/CLAUDE rules added; baseline inventory recorded.
- A5 Independent read-only review approved before merge/release.

## Linkage

- Task ID: 2026-12-16-base-frontend-directory-governance
- Task Manifest: `.harness/tasks/2026-12-16-base-frontend-directory-governance/manifest.json`
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: `docs/contracts/PLATFORM_CONTRACT.md`, `docs/architecture/frontend-directory-governance/migration-mapping.md`
- Evidence Directory: `.harness/evidence/2026-12-16-base-frontend-directory-governance/`
- Review File: `.harness/evidence/2026-12-16-base-frontend-directory-governance/review.md`

## Evidence Required

- Token/architecture/contrast/UI/build/test results.
- Migration mapping and baseline docs.
- Independent read-only review.

## Human Gates

- Maintainer instruction: plan and complete next tasks from frontend directory convergence and Design System governance task book.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Implementation complete
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
- [x] STATUS/TASK_INDEX refreshed
